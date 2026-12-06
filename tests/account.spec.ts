import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('account and linked pages keep Humanities360 branding and navigation',async({page},testInfo)=>{
 test.setTimeout(90000);
 await page.goto('/');
 await page.getByRole('navigation',{name:'Сургалтын үндсэн цэс'}).getByRole('link',{name:'Миний бүртгэл'}).click();
 await expect(page).toHaveURL(/\/saved$/);
 await expect(page.getByRole('heading',{name:'Миний бүртгэл',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Нэвтрэх',exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Миний үүлэн хадгалалт'})).toHaveCount(0);
 await expect(page.getByText('Хадгалсан төлөвлөгөө алга',{exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Бүртгэл үүсгэх',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Бүртгэл үүсгэх',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Нууц үгээ мартсан',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Нууц үг сэргээх',exact:true})).toBeVisible();
 await expect(page.locator('input[type=password]')).toHaveCount(0);
 await page.getByRole('button',{name:'Нэвтрэх',exact:true}).click();
 await expect(page.locator('input[type=password]')).toBeVisible();
 for(const route of ['/saved','/privacy','/saved/archive','/rights','/laws','/help','/advisor','/missing-page']){
  await page.goto(route);
  await expect(page.getByRole('banner').getByRole('link',{name:'Humanities360° нүүр'})).toBeVisible();
  await expect(page.getByRole('navigation',{name:'Сургалтын үндсэн цэс'})).toBeVisible();
  await expect(page.locator('body')).not.toContainText('HURMUST');
  await expect(page.locator('.site-header,.desktop-nav,.bottom-nav')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),route).toBe(false);
  if(['/saved','/privacy','/missing-page'].includes(route))expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations,route).toEqual([]);
 }
 await page.goto('/saved');await page.getByRole('link',{name:'Өмнө хадгалсан мэдээлэл'}).click();await expect(page).toHaveURL(/saved\/archive/);
 if(testInfo.project.name==='chromium-desktop'){
  for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:900});await page.goto('/saved');expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);await page.screenshot({path:`test-results/account-${width}.png`,fullPage:true});}
 }
});
