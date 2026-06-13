const { chromium } = require('C:/Users/my4le/AppData/Roaming/npm/node_modules/playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 900 });

  // Step 2 — navigate through step 1 first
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
    answers: {
      businessType: 'Dog Boarding & Daycare',
      yearsInBusiness: 6,
      firstName: 'Sarah',
      businessName: 'Happy Tails Boarding & Daycare'
    },
    valuationResult: {
      metricUsed: 'SDE',
      earnings: 220600,
      multipleRange: { low: 4, mid: 5, high: 6 },
      valuationLow: 882400,
      valuationMid: 1103000,
      valuationHigh: 1323600,
      hasNegativeEarnings: false
    },
    scores: {
      revenueQuality: { score: 80, label: 'Good' },
      profitability: { score: 75, label: 'Good' },
      transferability: { score: 65, label: 'Needs Work' },
      operations: { score: 70, label: 'Good' },
      marketPresence: { score: 85, label: 'Excellent' },
      totalScore: 75, scoreLabel: 'Strong'
    },
    tips: [
      { category: 'Transferability', tip: 'Document your SOPs and train a manager to run daily ops without you.' },
      { category: 'Operations', tip: 'Implement software to track appointments, payroll, and customer data.' }
    ]
  };
  await page.goto('http://localhost:3000/results');
  await page.evaluate((data) => sessionStorage.setItem('petbiz_results', JSON.stringify(data)), mockResults);
  await page.reload();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'results-page.png', fullPage: true });

  await browser.close();
  console.log('done');
})();
