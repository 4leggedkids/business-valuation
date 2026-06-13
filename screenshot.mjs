import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 900 });

// Step 2 — navigate through step 1
await page.goto('http://localhost:3000/valuation');
await page.waitForLoadState('networkidle');
await page.selectOption('select', { label: 'Dog Boarding & Daycare' });
await page.fill('input[placeholder="e.g., 5"]', '6');
const numInputs = page.locator('input[placeholder="0"]');
await numInputs.nth(0).fill('3');
await numInputs.nth(1).fill('2');
await numInputs.nth(2).fill('1');
await page.click('button:has-text("Yes")');
await page.click('button:has-text("Next")');
await page.waitForTimeout(600);
await page.screenshot({ path: 'form-step2.png', fullPage: true });

// Results page with injected mock data
const mockResults = {
  sde: 220600, ebitda: 220600,
  multipleRange: { low: 4, mid: 5, high: 6 },
  valuationRange: { low: 882400, mid: 1103000, high: 1323600 },
  scores: { revenue: 80, operations: 70, growth: 85, profitability: 75, transferability: 65 },
  totalScore: 75, scoreLabel: 'Strong',
  tips: [
    { category: 'Transferability', tip: 'Document your SOPs and train a manager to run daily ops without you.' },
    { category: 'Operations', tip: 'Implement software to track appointments, payroll, and customer data.' }
  ],
  answers: { businessType: 'Dog Boarding & Daycare', yearsInBusiness: 6 }
};
await page.goto('http://localhost:3000/results');
await page.evaluate((data) => sessionStorage.setItem('valuationResults', JSON.stringify(data)), mockResults);
await page.reload();
await page.waitForLoadState('networkidle');
await page.waitForTimeout(1000);
await page.screenshot({ path: 'results-page.png', fullPage: true });

await browser.close();
console.log('done');
