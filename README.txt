----------------------------------------------
SauceDemo-Playwright-Automation Framework
----------------------------------------------


Project Overview
++++++++++++++++
This project demonstrates a UI and API test automation framework developed using Playwright and TypeScript.
The framework follows the Page Object Model (POM) design pattern to improve code reusability, maintainability and test organisation.
The UI tests automate key user journeys on the SauceDemo e-commerce application. API tests demonstrate API request and response validation.
GitHub Actions is integrated to automatically execute the automated tests whenever code is pushed to the main branch or a pull request is created against main.

Technologies Used
+++++++++++++++++
*Playwright
*TypeScript
*Node.js
*Page Object Model (POM)
*REST API Testing
*Git and GitHub
*GitHub Actions
*HTML Test Reporting

Framework Architecture
+++++++++++++++++++++++
The project follows a structured approach to separate page actions, test cases, test data and reusable API functionality.

SauceDemo-Playwright-Framework
    .github
        workflows
            playwright.yml
    pages
        LoginPage.ts
        ProductsPage.ts
        CartPage.ts
        CheckOut1InfoPage.ts
        CheckOut2OverviewPage.ts
        CheckOut3ComplePage.ts
    tests
        Login.spec.ts
        Product.spec.ts
        Cart.spec.ts
        CheckOut.spec.ts
        API 
            posts.api.spec.ts
    test-data
        testData.ts
playwright.config.ts
package.json
package-lock.json
README.txt

UI Test Coverage
++++++++++++++++
The UI automation covers key functionality of the SauceDemo application, including:
*Login functionality with valid and invalid credentials.
*Locked user login validation.
*Product listing and product sorting.
*Adding products to the shopping cart.
*Shopping cart functionality.
*Checkout process and order completion.

API Test Coverage
+++++++++++++++++
API automation demonstrates:
*Sending HTTP requests.
*Validating HTTP response status codes.
*Validating API response data.
*Testing API operations using Playwright's API testing capabilities.

The API tests use the JSONPlaceholder test API.

Page Object Model (POM)
+++++++++++++++++++++++
The framework uses the Page Object Model design pattern.
Each page has a dedicated class containing its locators and relevant page actions.
such as
*LoginPage handles login-related actions.
*ProductsPage handles product selection and sorting.
*CartPage handles shopping cart operations.
*CheckoutPage handles checkout-related actions.
This approach reduces code duplication and makes test maintenance easier.

Running the Tests Locally
+++++++++++++++++++++++++
Prerequisites
Install the following:
*Node.js
*npm
*Git

Clone the repository
++++++++++++++++++++
git clone https://github.com/nahani-uk/SauceDemo-Playwright-Framework.git

Navigate to the project
+++++++++++++++++++++++
cd SauceDemo-Playwright-Framework

Install dependencies
++++++++++++++++++++
npm ci

Install Playwright browsers
+++++++++++++++++++++++++++
npx playwright install

Run all UI and API tests
++++++++++++++++++++++++
npx playwright test

Run UI tests only
+++++++++++++++++
npx playwright test tests/ui

Run API tests only
++++++++++++++++++
npx playwright test tests/api

View the HTML report
++++++++++++++++++++
npx playwright show-report

GitHub Actions – Continuous Integration
+++++++++++++++++++++++++++++++++++++++
GitHub Actions is integrated into this project to automate test execution.
The workflow is configured in:
.github/workflows/playwright.yml
The automated workflow is triggered when:
*Code is pushed to the main branch.
*A pull request is created against the main branch.

CI Workflow
+++++++++++
1.Checkout the GitHub repository.
2.Set up Node.js.
3.Install project dependencies using npm ci.
4.Install Playwright browsers.
5.Execute UI and API automation tests.
6.Generate the Playwright HTML report.
7.Upload the HTML report as a GitHub Actions artifact.

View GitHub Actions Results
+++++++++++++++++++++++++++
View workflow runs
The HTML test report can be downloaded from the Artifacts section of a completed GitHub Actions workflow run.
Test Reporting
Playwright's HTML reporter provides detailed test execution results, including:
*Passed tests.
*Failed tests.
*Skipped tests.
*Execution details.
*Error information.
*Trace information when captured.

Project Objective
++++++++++++++++++
The objective of this project is to demonstrate practical experience in:
*Designing a maintainable automation framework.
*Applying the Page Object Model design pattern.
*Automating UI and API tests using Playwright and TypeScript.
*Managing test data and reusable components.
*Using Git and GitHub for version control.
*Implementing continuous integration using GitHub Actions.
*Analysing automated test execution results.






