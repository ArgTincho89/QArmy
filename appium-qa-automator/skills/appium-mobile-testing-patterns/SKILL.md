---
name: appium-mobile-testing-patterns
description: Define and implement Appium mobile test automation following best practices for Android and iOS. Covers project structure, Screen Object Model, naming conventions, locator strategies, configuration, and cross-platform patterns. Use when creating or organizing Appium test suites, converting mobile test cases into automated scripts, or establishing mobile testing standards.
---

# Appium Mobile Testing Patterns

This skill implements **production-ready, maintainable Appium test suites** for Android and iOS, following the Screen Object Model pattern and the project structure defined in this guide.

---

## Mandatory Output Location

All automated mobile tests **MUST** be saved under:

```
<project_folder>/tests/04_mobile_tests/
```

Never save test files outside this path unless the user explicitly requests it.

---

## Project Folder Structure

```
<project_folder>/
├── agent_config.json               # Appium capabilities (Android + iOS) — default name;
│                                    # follow the project's own config file/convention instead
│                                    # if it already has one (see the agent's "Load Configuration" step)
└── tests/
    └── 04_mobile_tests/
        ├── conftest.py             # pytest fixtures: session, driver setup/teardown
        ├── pytest.ini              # pytest configuration
        ├── requirements.txt        # appium-python-client, pytest, allure-pytest
        │
        ├── config/
        │   ├── __init__.py
        │   ├── android_config.py   # Android desired capabilities
        │   └── ios_config.py       # iOS desired capabilities
        │
        ├── screens/                # Screen Object Model (SOM)
        │   ├── __init__.py
        │   ├── base_screen.py      # BaseScreen: shared waits, interactions
        │   ├── android/
        │   │   ├── __init__.py
        │   │   └── <feature>_screen.py
        │   └── ios/
        │       ├── __init__.py
        │       └── <feature>_screen.py
        │
        ├── tests/
        │   ├── __init__.py
        │   ├── android/
        │   │   ├── __init__.py
        │   │   └── test_<feature>.py
        │   └── ios/
        │       ├── __init__.py
        │       └── test_<feature>.py
        │
        ├── utils/
        │   ├── __init__.py
        │   ├── wait_helpers.py     # Explicit wait wrappers
        │   ├── gestures.py         # Swipe, scroll, tap helpers
        │   └── screenshot.py       # Screenshot on failure
        │
        ├── screenshots/            # Captured screenshots (failure captures, visual-step evidence)
        │
        └── test_data/
            ├── android_test_data.json
            └── ios_test_data.json
```

---

## Naming Conventions

### Files
| Artifact | Convention | Example |
|---|---|---|
| Screen Object | `<feature>_screen.py` | `login_screen.py` |
| Test file | `test_<feature>.py` | `test_login.py` |
| Config file | `<platform>_config.py` | `android_config.py` |
| Utility file | `<purpose>_helpers.py` | `wait_helpers.py` |

### Classes
| Artifact | Convention | Example |
|---|---|---|
| Screen class | `<Feature>Screen` | `LoginScreen`, `HomeScreen` |
| Test class | `Test<Feature>` | `TestLogin`, `TestCheckout` |
| Base screen | `BaseScreen` | `BaseScreen` |
| Config class | `<Platform>Config` | `AndroidConfig`, `IOSConfig` |

### Methods
| Type | Convention | Example |
|---|---|---|
| Action | `<verb>_<noun>()` | `tap_login_button()` |
| Getter | `get_<element>()` | `get_error_message()` |
| Assertion | `verify_<condition>()` | `verify_login_success()` |
| Navigation | `navigate_to_<screen>()` | `navigate_to_home()` |

### Test Methods
```python
def test_<scenario>_<condition>(self):
    # Examples:
    def test_login_with_valid_credentials(self):
    def test_login_with_invalid_password_shows_error(self):
    def test_checkout_completes_order_successfully(self):
```

---

## Regression pack tagging — `@pytest.mark.pack_low|medium|high` (MANDATORY)

The general contract is: one regression-pack marker per test case ID, carried verbatim from
the design's `Regression pack` column (`LOW`/`MEDIUM`/`HIGH`/`BLOCKED`), so CI can select
cumulative subsets by level. If the host project already defines its own tagging
convention, follow that instead. Below is what is specific to Appium/pytest.

**Mobile fallback** (only when the `Regression pack` column is empty — mobile test plans
label priority by name, not `P0/P1/P2`; flag every inference with a comment):

- `priority = Critical`, or `@smoke` → `pack_low`
- `priority = High` or `Medium` → `pack_medium`
- `priority = Low` or none → `pack_high`

**`pytest.ini` must register the markers** (extend the existing `markers =` section) —
without this, pytest treats them as typos and the pack filter silently matches nothing:

```ini
markers =
    smoke: smoke tests for critical paths
    android: tests for Android platform
    ios: tests for iOS platform
    pack_low: regression pack LOW — every commit, smoke / critical-path
    pack_medium: regression pack MEDIUM — nightly, cumulative with LOW
    pack_high: regression pack HIGH — pre-release, cumulative with MEDIUM
```

```python
class TestLogin:
    @pytest.mark.pack_low
    def test_login_valid_credentials(self, android_driver):
        """TC-LOGIN-001: Successful login with valid credentials."""
        ...

    @pytest.mark.skip(reason="BLOCKED: device fingerprint API not available yet")
    def test_login_with_biometrics(self, android_driver):
        """TC-LOGIN-004: Successful login via fingerprint."""
        ...
```

## Screen Object Model (SOM) — Base Class

```python
# tests/04_mobile_tests/screens/base_screen.py
from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException
import logging

logger = logging.getLogger(__name__)

DEFAULT_TIMEOUT = 10


class BaseScreen:
    """Base class for all Screen Objects. Never instantiate directly."""

    def __init__(self, driver):
        self.driver = driver
        self.wait = WebDriverWait(driver, DEFAULT_TIMEOUT)

    # ── Element retrieval ────────────────────────────────────────────
    def find_element(self, locator: tuple, timeout: int = DEFAULT_TIMEOUT):
        """Wait and return a visible element. Raises TimeoutException."""
        by, value = locator
        return WebDriverWait(self.driver, timeout).until(
            EC.visibility_of_element_located((by, value)),
            message=f"Element not found: {locator}"
        )

    def find_elements(self, locator: tuple, timeout: int = DEFAULT_TIMEOUT):
        return WebDriverWait(self.driver, timeout).until(
            EC.presence_of_all_elements_located(locator)
        )

    def is_element_visible(self, locator: tuple, timeout: int = 5) -> bool:
        try:
            WebDriverWait(self.driver, timeout).until(
                EC.visibility_of_element_located(locator)
            )
            return True
        except TimeoutException:
            return False

    # ── Interactions ─────────────────────────────────────────────────
    def tap(self, locator: tuple, timeout: int = DEFAULT_TIMEOUT):
        element = self.find_element(locator, timeout)
        element.click()
        logger.debug(f"Tapped: {locator}")

    def type_text(self, locator: tuple, text: str, clear_first: bool = True):
        element = self.find_element(locator)
        if clear_first:
            element.clear()
        element.send_keys(text)
        logger.debug(f"Typed '{text}' into: {locator}")

    def get_text(self, locator: tuple) -> str:
        return self.find_element(locator).text

    # ── Gestures ─────────────────────────────────────────────────────
    def scroll_down(self, swipes: int = 3):
        size = self.driver.get_window_size()
        start_x = size["width"] // 2
        start_y = int(size["height"] * 0.8)
        end_y = int(size["height"] * 0.2)
        for _ in range(swipes):
            self.driver.swipe(start_x, start_y, start_x, end_y, 800)

    def scroll_to_element(self, locator: tuple, max_swipes: int = 5):
        for _ in range(max_swipes):
            if self.is_element_visible(locator, timeout=2):
                return self.find_element(locator)
            self.scroll_down(swipes=1)
        raise TimeoutException(f"Element not found after scrolling: {locator}")

    # ── Screenshot ───────────────────────────────────────────────────
    def take_screenshot(self, name: str):
        path = f"tests/04_mobile_tests/screenshots/{name}.png"
        self.driver.save_screenshot(path)
        return path
```

---

## Screen Object — Android Example

```python
# tests/04_mobile_tests/screens/android/login_screen.py
from appium.webdriver.common.appiumby import AppiumBy
from ..base_screen import BaseScreen


class LoginScreen(BaseScreen):
    """Login screen for Android."""

    # ── Locators (prefer Accessibility ID > Resource ID > XPath) ────
    USERNAME_FIELD = (AppiumBy.ACCESSIBILITY_ID, "username_input")
    PASSWORD_FIELD = (AppiumBy.ACCESSIBILITY_ID, "password_input")
    LOGIN_BUTTON   = (AppiumBy.ACCESSIBILITY_ID, "login_button")
    ERROR_MESSAGE  = (AppiumBy.ID, "com.app.package:id/error_text")

    # ── Actions ──────────────────────────────────────────────────────
    def enter_username(self, username: str):
        self.type_text(self.USERNAME_FIELD, username)

    def enter_password(self, password: str):
        self.type_text(self.PASSWORD_FIELD, password)

    def tap_login(self):
        self.tap(self.LOGIN_BUTTON)

    def login(self, username: str, password: str):
        """Full login action — composes atomic steps."""
        self.enter_username(username)
        self.enter_password(password)
        self.tap_login()

    # ── Verifications ────────────────────────────────────────────────
    def verify_error_message(self, expected_text: str):
        actual = self.get_text(self.ERROR_MESSAGE)
        assert actual == expected_text, f"Expected '{expected_text}', got '{actual}'"

    def is_login_button_enabled(self) -> bool:
        return self.find_element(self.LOGIN_BUTTON).is_enabled()
```

---

## Screen Object — iOS Example

```python
# tests/04_mobile_tests/screens/ios/login_screen.py
from appium.webdriver.common.appiumby import AppiumBy
from ..base_screen import BaseScreen


class LoginScreen(BaseScreen):
    """Login screen for iOS."""

    # iOS uses name/accessibility_id and XCUIElementType predicates
    USERNAME_FIELD = (AppiumBy.ACCESSIBILITY_ID, "usernameTextField")
    PASSWORD_FIELD = (AppiumBy.ACCESSIBILITY_ID, "passwordTextField")
    LOGIN_BUTTON   = (AppiumBy.ACCESSIBILITY_ID, "loginButton")
    ERROR_LABEL    = (AppiumBy.XPATH, "//XCUIElementTypeStaticText[@name='errorLabel']")

    def enter_username(self, username: str):
        self.type_text(self.USERNAME_FIELD, username)

    def enter_password(self, password: str):
        self.type_text(self.PASSWORD_FIELD, password)

    def tap_login(self):
        self.tap(self.LOGIN_BUTTON)

    def login(self, username: str, password: str):
        self.enter_username(username)
        self.enter_password(password)
        self.tap_login()

    def verify_error_displayed(self, expected_text: str):
        actual = self.get_text(self.ERROR_LABEL)
        assert actual == expected_text, f"Expected '{expected_text}', got '{actual}'"
```

---

## Configuration

### agent_config.json (project root)
```json
{
  "android": {
    "platformName": "Android",
    "appium:automationName": "UiAutomator2",
    "appium:deviceName": "emulator-5554",
    "appium:platformVersion": "13.0",
    "appium:appPackage": "com.example.app",
    "appium:appActivity": ".MainActivity",
    "appium:noReset": false,
    "appium:newCommandTimeout": 60
  },
  "ios": {
    "platformName": "iOS",
    "appium:automationName": "XCUITest",
    "appium:deviceName": "iPhone 15",
    "appium:platformVersion": "17.0",
    "appium:bundleId": "com.example.app",
    "appium:noReset": false,
    "appium:newCommandTimeout": 60
  },
  "appium_server_url": "http://localhost:4723"
}
```

### Config classes
```python
# tests/04_mobile_tests/config/android_config.py
import json
from pathlib import Path

def load_android_capabilities() -> dict:
    config_path = Path(__file__).parents[3] / "agent_config.json"
    with open(config_path) as f:
        return json.load(f)["android"]
```

---

## conftest.py — Fixtures

```python
# tests/04_mobile_tests/conftest.py
import pytest
import json
from pathlib import Path
from appium import webdriver
from appium.options import AppiumOptions


def load_config(platform: str) -> dict:
    config_path = Path(__file__).parents[2] / "agent_config.json"
    with open(config_path) as f:
        data = json.load(f)
    return data[platform], data.get("appium_server_url", "http://localhost:4723")


@pytest.fixture(scope="function")
def android_driver():
    """Creates an Android Appium driver. Quits after each test."""
    caps, server_url = load_config("android")
    options = AppiumOptions().load_capabilities(caps)
    driver = webdriver.Remote(server_url, options=options)
    yield driver
    driver.quit()


@pytest.fixture(scope="function")
def ios_driver():
    """Creates an iOS Appium driver. Quits after each test."""
    caps, server_url = load_config("ios")
    options = AppiumOptions().load_capabilities(caps)
    driver = webdriver.Remote(server_url, options=options)
    yield driver
    driver.quit()
```

---

## Test Class — Android

```python
# tests/04_mobile_tests/tests/android/test_login.py
import pytest
from screens.android.login_screen import LoginScreen
from screens.android.home_screen import HomeScreen


class TestLogin:
    """
    Test Suite: Login functionality — Android
    Traceability: TC-LOGIN-001, TC-LOGIN-002, TC-LOGIN-003
    """

    def test_login_with_valid_credentials(self, android_driver):
        """TC-LOGIN-001: Successful login with valid user."""
        login = LoginScreen(android_driver)
        home = HomeScreen(android_driver)

        login.login("valid_user@example.com", "ValidPass123")

        assert home.is_visible(), "Home screen should be visible after login"

    def test_login_with_invalid_password_shows_error(self, android_driver):
        """TC-LOGIN-002: Login fails with invalid password."""
        login = LoginScreen(android_driver)

        login.login("valid_user@example.com", "wrong_password")

        login.verify_error_message("Invalid credentials. Please try again.")

    def test_login_button_disabled_when_fields_empty(self, android_driver):
        """TC-LOGIN-003: Login button is disabled when fields are empty."""
        login = LoginScreen(android_driver)

        assert not login.is_login_button_enabled(), \
            "Login button should be disabled when credentials are empty"
```

---

## Locator Strategy Priority

Apply locators in this order — most stable to least stable:

| Priority | Strategy | Android | iOS | When to use |
|---|---|---|---|---|
| 1 | Accessibility ID | `content-desc` | `accessibilityIdentifier` | Always preferred |
| 2 | Resource ID | `resource-id` | — | Android stable IDs |
| 3 | iOS Predicate String | — | `label == 'Login'` | iOS semantic queries |
| 4 | iOS Class Chain | — | `**/XCUIElementTypeButton` | iOS hierarchical |
| 5 | Class Name | `android.widget.Button` | `XCUIElementTypeButton` | Fallback |
| 6 | XPath | `//android.widget.*` | `//XCUIElementType*` | Last resort |

**Never use index-based XPath** (e.g., `(//Button)[2]`) — fragile and non-deterministic.

---

## Best Practices

### Do
- Use **explicit waits** via `WebDriverWait` — never `time.sleep()`
- Keep **one assertion per test** (or closely related assertions)
- Make each test **independent** — no shared state between tests
- Use `scope="function"` for driver fixtures to ensure clean state
- Name locators as **UPPER_CASE constants** in Screen classes
- Add **docstrings** to every test with the TC ID for traceability
- Implement `teardown` in conftest to reset app state
- Use `noReset: false` for clean state between tests (unless performance-critical)

### Don't
- Do NOT hardcode waits with `time.sleep()`
- Do NOT use XPath with element index
- Do NOT put assertions inside Screen Object methods (return values instead)
- Do NOT share driver between tests
- Do NOT mix Android and iOS locators in the same Screen class
- Do NOT use `find_element_by_*` deprecated APIs (use `AppiumBy`)

---

## pytest.ini

```ini
[pytest]
testpaths = tests/04_mobile_tests/tests
python_files = test_*.py
python_classes = Test*
python_functions = test_*
addopts = -v --tb=short --screenshot=on-failure
markers =
    android: marks tests as Android only
    ios: marks tests as iOS only
    smoke: smoke test subset
    regression: full regression
```

---

## requirements.txt

```
appium-python-client>=3.0.0
selenium>=4.0.0
pytest>=7.0.0
pytest-html>=4.0.0
allure-pytest>=2.13.0
```

---

## AUTOMATION_SUMMARY.md Template

After generating tests, always create:

```markdown
# Mobile Test Automation Summary

## Generated: <date>
## Platform(s): Android | iOS | Both

### Test Files Created
| File | Test Class | Test Cases | TC IDs |
|---|---|---|---|
| tests/android/test_login.py | TestLogin | 3 | TC-LOGIN-001..003 |

### Screen Objects Created
| File | Class | Methods |
|---|---|---|
| screens/android/login_screen.py | LoginScreen | enter_username, enter_password, tap_login, verify_error_message |

### Configuration
- Appium server: http://localhost:4723
- Android device: emulator-5554 (Android 13)
- iOS device: iPhone 15 Simulator (iOS 17)

### How to Run
```bash
# Android only
pytest tests/04_mobile_tests/tests/android/ -v -m android

# iOS only
pytest tests/04_mobile_tests/tests/ios/ -v -m ios

# All tests
pytest tests/04_mobile_tests/ -v

# Smoke tests
pytest tests/04_mobile_tests/ -v -m smoke
```

### Coverage
- Total test cases designed: X
- Automated: X
- Pending: X
- Reason for pending: <describe>
```

---

## Cross-Platform Tests (Parametrized)

When the same test logic applies to both platforms:

```python
# tests/04_mobile_tests/tests/test_login_cross_platform.py
import pytest

@pytest.mark.parametrize("driver_fixture", ["android_driver", "ios_driver"])
def test_login_valid_credentials(driver_fixture, request):
    driver = request.getfixturevalue(driver_fixture)
    platform = "android" if "android" in driver_fixture else "ios"

    if platform == "android":
        from screens.android.login_screen import LoginScreen
        from screens.android.home_screen import HomeScreen
    else:
        from screens.ios.login_screen import LoginScreen
        from screens.ios.home_screen import HomeScreen

    login = LoginScreen(driver)
    home = HomeScreen(driver)

    login.login("user@example.com", "Pass123")
    assert home.is_visible()
```
