import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

test('learning categories, courses, PDFs and responsive accessibility',async({page,request},testInfo)=>{
 test.setTimeout(120000);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 for(const route of ['/','/categories/humanities','/categories/languages','/courses/society','/courses/psychology','/courses/public-relations','/courses/tourism','/courses/korean','/saved','/privacy']){
  const response=await page.goto(route);expect(response?.status()).toBe(200);
  await expect(page.locator('h1')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),route).toBe(false);
  expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations,route).toEqual([]);
 }
 await page.goto('/categories/humanities');await expect(page.locator('.learn-card')).toHaveCount(4);
 await page.goto('/categories/languages');await expect(page.locator('.learn-card')).toHaveCount(1);
 await page.locator('.learn-card').click();await expect(page).toHaveURL(/courses\/korean/);await expect(page.locator('.learn-empty')).toContainText('Материал удахгүй нэмэгдэнэ');await expect(page.locator('iframe')).toHaveCount(0);
 for(const slug of ['society','psychology']){
  await page.goto(`/courses/${slug}`);await expect(page.getByTitle(/PDF уншигч/)).toHaveAttribute('src',`/materials/${slug}.pdf#view=FitH`);
  const response=await request.get(`/materials/${slug}.pdf`);expect(response.status()).toBe(200);expect(response.headers()['content-type']).toContain('application/pdf');expect(response.headers()['x-frame-options']).toBe('SAMEORIGIN');expect(response.headers()['content-security-policy']).toContain("frame-ancestors 'self'");
  const hash=(data:Buffer)=>createHash('sha256').update(data).digest('hex');expect(hash(await response.body())).toBe(hash(readFileSync(`public/materials/${slug}.pdf`)));
  const download=page.waitForEvent('download');await page.getByRole('link',{name:'Татаж авах'}).click();expect((await download).suggestedFilename()).toMatch(/\.pdf$/);
 }
 await page.goto('/');await page.getByRole('navigation',{name:'Сургалтын үндсэн цэс'}).getByRole('link',{name:'Миний бүртгэл'}).click();await expect(page).toHaveURL(/saved/);await expect(page.getByRole('heading',{name:'Нэвтрэх',exact:true})).toBeVisible();
 if(testInfo.project.name==='chromium-desktop'){
  for(const width of [320,390,768,1024,1440]){await page.setViewportSize({width,height:900});for(const route of ['/','/courses/society','/categories/humanities']){await page.goto(route);expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),`${width} ${route}`).toBe(false);}await page.goto('/');await page.screenshot({path:`test-results/learning-${width}.png`,fullPage:true});}
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/courses/missing');await expect(page.getByRole('heading',{name:'Хуудас олдсонгүй'})).toBeVisible();expect(errors).toEqual([]);
});
