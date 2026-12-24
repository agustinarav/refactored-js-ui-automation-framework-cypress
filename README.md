# Cypress UI Automation Framework

## Overview

This project contains a refactored UI test automation framework developed with Cypress and JavaScript.

The framework was designed to improve code organization, maintainability, and reusability by applying the Page Object Model pattern, Factory pattern, and software design principles.

The application under test is [SauceDemo](https://www.saucedemo.com/).

## Technologies

- JavaScript
- Cypress
- Bun
- Node.js

## Project Structure

The framework is organized into three main layers:

### 1. Core Layer

Contains generic framework functionality that is not specific to the tested application.

- `basePage.js`: Provides reusable page navigation functionality.

### 2. Business Layer

Contains functionality related to the application under test.

- `pages/`
  - `loginPage.js`: Handles login page interactions.
  - `productListPage.js`: Handles product listing interactions.
  - `cartPage.js`: Handles shopping cart interactions.
- `factories/`
  - `userFactory.js`: Creates test user objects with different credentials and account types.

### 3. Tests Layer

Contains automated test scenarios and Cypress configuration.

- `e2e/login.cy.js`: Login scenarios (successful, invalid credentials, and locked account).
- `e2e/cart.cy.js`: Shopping cart scenario (removing a product).
- `cypress.config.js`: Defines the Cypress configuration.
- `support/`: Contains support files and shared commands.

## Design Patterns

### Page Object Model (POM)

Each application page is represented by a separate class that encapsulates its selectors and interactions.

This separates test scenarios from page-specific implementation details and improves maintainability.

### Factory Pattern

The `UserFactory` provides predefined test user objects based on the requested user type.

This centralizes test credentials and avoids repeating user data across test scenarios.

## Design Principles

- **DRY (Don't Repeat Yourself):** Reusable methods and centralized test data reduce code duplication.
- **KISS (Keep It Simple, Stupid):** The framework uses straightforward classes and methods to keep the implementation easy to understand.
- **YAGNI (You Aren't Gonna Need It):** Only the functionality required by the current tests has been implemented, avoiding unnecessary abstractions.

## Automated Test Scenarios

The framework covers the following scenarios:

1. Successful login with valid credentials.
2. Login attempt with invalid credentials.
3. Login attempt with a locked user account.
4. Removing a product from the shopping cart.

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd <project-folder>
```

Install dependencies:

```bash
bun install
```

## Running Tests

Run tests in headless mode:

```bash
bun run test
```

Open Cypress Test Runner:

```bash
bun run cy:open
```

## Application Under Test

SauceDemo: https://www.saucedemo.com/