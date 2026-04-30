import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright'; // 1
import { text } from 'node:stream/consumers';

test.describe('Accessibility Testing with Playwright and Axe', () => { // 2
  test.setTimeout(120000);

  test('Scan an entire page: should not detect any accessibility issues', 
    async ({ page }) => {
    
    await page.goto('https://www.becu.org/', { timeout: 90000 }); // 3
    
    const accessibilityScanResults = await new AxeBuilder({ page }).analyze(); // 4

    expect(accessibilityScanResults.violations).toEqual([]); // 75 lines
  });

  test('Scan part of a page: certain elements should not detect accessibility issues', 
    async ({page,}) => {
    
    await page.goto('https://www.becu.org/', { timeout: 90000 });
    
    await page.locator('.dropdown-toggle').filter({ hasText: 'Planning & Investing' }).click();

  // It is important to waitFor() the page to be in the desired
  // state *before* running analyze(). Otherwise, axe might not
  // find all the elements your test expects it to scan.
    await page.getByText('Investment Calculators').waitFor();

    const accessibilityScanResults = await new AxeBuilder({ page })
      .include('.flex-col') //5 elements
      .include('a[href="https://www.becu.org/blog"]') //3 elements
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('Scan for WCAG violations: should not detect WCAG A or AA violations', 
    async ({ page }) => {
    
    await page.goto('https://www.becu.org/', { timeout: 90000 });
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  
  test('Exclude individual elements from a scan: should not detect certain elements with known issues', 
    async ({page,}) => {
    
    await page.goto('https://www.becu.org/', { timeout: 90000 });
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .exclude('h4.heading2.m-0.px-3.py-4', { hasText: 'Home Loans' })
      .exclude('div#skipfootercontent') // Exclude the entire footer
      .analyze();
      //compare the test result with the 1st test with 75 lines error
    expect(accessibilityScanResults.violations).toEqual([]);
  });


  test('Disable individual scan rules: should not detect violations of rules with known issues', 
    async ({page,}) => {
    await page.goto('https://www.becu.org/', { timeout: 90000 });

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(["heading-order", "region"]) //cannot write into 2 lines of disableRules, must merge to one line
      .analyze();
      //compare the test result with the 1st test with 75 lines error
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('Scan Result Attachment', 
    async ({ page }, testInfo) => {
    await page.goto('https://www.wsecu.org/', { timeout: 90000 });

    const accessibilityScanResults = await new AxeBuilder({ page })
      .disableRules(["region"])//otherwise 67 lines of error
      .analyze();
    // Attach the accessibility scan results to http://localhost:9323/ 
    // under this case, attachment name is "accessibility-scan-results". 
    // The content type is application/json, and the body is the stringified JSON of the scan results.
    await testInfo.attach('my-accessibility-scan-results', {
      body: JSON.stringify(accessibilityScanResults, null, 2),
      contentType: 'application/json'
    });
    
    expect(accessibilityScanResults.violations).toEqual([]);
  });




});