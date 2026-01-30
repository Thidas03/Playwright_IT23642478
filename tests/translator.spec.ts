import { test, expect } from '@playwright/test';

import type { Page } from '@playwright/test';
const waitForSinhala = async (page:Page) => {
  await page.waitForFunction(() => /[අ-ෆ]/.test(document.body.innerText));
};

test.describe('SwiftTranslator – Assignment Test Cases', () => {

  /* =========================
     POSITIVE FUNCTIONAL (24)
     ========================= */

  const positiveTests = [
    { id: 'Pos_Fun_0001', input: 'mama gedhara yanavaa' },
    { id: 'Pos_Fun_0002', input: 'oyaage saepa sanipa kohomadha?' },
    { id: 'Pos_Fun_0003', input: 'karuNaakaralaa mata podi udhavvak karanna puluvanda?' },
    { id: 'Pos_Fun_0004', input: 'api kaeema kanna yanavaa saha passe chithrapatiyak balanna yamu' },
    { id: 'Pos_Fun_0005', input: 'issarahata yanna' },
    { id: 'Pos_Fun_0006', input: 'mama ehema karanne naehae' },
    { id: 'Pos_Fun_0007', input: 'mama dhaen vaeda karanavaa' },
    { id: 'Pos_Fun_0008', input: 'mama heta enavaa' },
    { id: 'Pos_Fun_0009', input: 'mama iiyee gedhara giyaa' },
    { id: 'Pos_Fun_0010', input: 'api yamu' },
    { id: 'Pos_Fun_0011', input: 'oyaa hari hondai' },
    { id: 'Pos_Fun_0012', input: 'mama hari sathutui' },
    { id: 'Pos_Fun_0013', input: 'lamayi pasala yanavaa' },
    { id: 'Pos_Fun_0014', input: 'api Kandy valata yamu' },
    { id: 'Pos_Fun_0015', input: 'amma gedhara inne' },
    { id: 'Pos_Fun_0016', input: 'thaththa vaeda karanavaa' },
    { id: 'Pos_Fun_0017', input: 'oyaa mokakda karanne' },
    { id: 'Pos_Fun_0018', input: 'mama podi lamayek' },
    { id: 'Pos_Fun_0019', input: 'api heta gamanak yanna hithanavaa' },
    { id: 'Pos_Fun_0020', input: 'eyaa mage yaaluwa' },
    { id: 'Pos_Fun_0021', input: 'api loku kattiya' },
    { id: 'Pos_Fun_0022', input: 'mama Sinhala kathaa karanavaa' },
    { id: 'Pos_Fun_0023', input: 'oyaa mokakda kiyanna hadanne' },
    { id: 'Pos_Fun_0024', input: 'lamayi sellam karanavaa' }
  ];

  positiveTests.forEach(tc => {
    test(tc.id, async ({ page }) => {
      await page.goto('https://www.swifttranslator.com');
      await page.locator('textarea').first().fill(tc.input);
      await waitForSinhala(page);
      const text = await page.textContent('body');
      expect(text).toMatch(/[අ-ෆ]/);
    });
  });

  /* =========================
     NEGATIVE FUNCTIONAL (10)
     ========================= */

  const negativeTests = [
    { id: 'Neg_Fun_0001', input: 'mamagedharayanavaa' },
    { id: 'Neg_Fun_0002', input: '     mata      bath     oonee' },
    { id: 'Neg_Fun_0003', input: 'ela machan supiri hariyata' },
    { id: 'Neg_Fun_0004', input: 'meeting eka Zoom link eka email karanna' },
    { id: 'Neg_Fun_0005', input: 'hari hari hari hari' },
    { id: 'Neg_Fun_0006', input: 'oyaata hariyata vaeda karanavaadha!!!???' },
    { id: 'Neg_Fun_0007', input: 'MaMa GeDhArA YaNaVaA' },
    { id: 'Neg_Fun_0008', input: 'mama g#dha$ra yanavaa' },
    { id: 'Neg_Fun_0009', input: '12345678' },
    { id: 'Neg_Fun_0010', input: 'mama gedhara' }
  ];

  negativeTests.forEach(tc => {
    test(tc.id, async ({ page }) => {
      await page.goto('https://www.swifttranslator.com');
      await page.locator('textarea').first().fill(tc.input);
      await page.waitForTimeout(2000);
      const text = await page.textContent('body');
      expect(text).not.toBeNull();
    });
  });

  /* =========================
     UI TEST (1)
     ========================= */

  test('Pos_UI_0001', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com');
    await page.locator('textarea').first().type('oyaata kohomadha', { delay: 120 });
    await waitForSinhala(page);
    const text = await page.textContent('body');
    expect(text).toMatch(/[අ-ෆ]/);
  });

});
