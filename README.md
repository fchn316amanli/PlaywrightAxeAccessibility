# Playwright + AXE Accessibility Testing Project

Set up for running automated tests with Playwright and AXE for accessibility checks. Language is JavaScript(TypeScript).

## Libraries Used

- **[@playwright/test](https://www.npmjs.com/package/@playwright/test)**: powerful testing framework for automation testing
- **[@types/node](https://www.npmjs.com/package/@types/node)**: TypeScript definitions for Node.js, ensuring compatibility and type safety when using Node.js APIs.
- **[@axe-core/playwright](https://www.npmjs.com/package/@axe-core/playwright)**: Axe accessibility testing engine integrated with Playwright.

## Quick Overview

- accessibility practices
- playwright.config.js is modified to suite personal low-configuration laptop:  
    - fullyParallel: false 
    - workers:1
- add test.setTimeout(120000) to overwrite the default test timeout of 30000
- add { timeout: 90000 } to page.goto(URL) to overwrite the default timeout of 30000

## Running Tests

- in project folder, open Terminal, run "npx playwright test". 
- the test report will launch in browser as a new page of http://localhost:9323
