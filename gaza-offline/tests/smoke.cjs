const assert = require('node:assert/strict');
const {chromium} = require('playwright');
(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
 const page=await context.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 await page.goto(process.env.BASE_URL||'http://localhost:8000/');
 await page.waitForFunction(()=>document.querySelector('#offlineStatus').textContent.includes('جاهز'));
 assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.locator('#language').click();
 assert.equal(await page.locator('html').getAttribute('dir'),'ltr');
 await page.locator('[data-tab="water"]').click();
 await page.locator('#stock').fill('120');await page.locator('#people').fill('4');await page.locator('#dailyWater').fill('10');
 await page.locator('#waterForm button').click();assert.equal(await page.locator('#days').textContent(),'3');
 await page.locator('[data-tab="energy"]').click();
 await page.locator('#watts').fill('10');await page.locator('#hours').fill('5');await page.locator('#quantity').fill('2');await page.locator('#battery').fill('100');
 await page.locator('#energyForm button').click();assert.equal(await page.locator('#energyWh').textContent(),'100');assert.equal(await page.locator('#batteryHours').textContent(),'5 hours');
 await page.locator('[data-tab="learn"]').click();
 for(const i of [1,1,2]){await page.locator('.choice').nth(i).click();await page.locator('#nextQuestion').click();}
 assert.match(await page.locator('#feedback').textContent(),/3 \/ 3/);
 await page.locator('[data-tab="notes"]').click();
 await page.locator('#noteTitle').fill('Test note');await page.locator('#noteBody').fill('Saved <script> as text');await page.locator('#noteForm button[type="submit"]').click();
 assert.equal(await page.locator('.note h3').textContent(),'Test note');assert.equal(await page.locator('.note p').textContent(),'Saved <script> as text');
 await page.locator('.note button').first().click();await page.locator('#noteBody').fill('Updated');await page.locator('#noteForm button[type="submit"]').click();
 const download=page.waitForEvent('download');await page.locator('#exportNotes').click();const file=await (await download).path();
 await page.locator('.note button').last().click();assert.equal(await page.locator('.note').count(),0);
 await page.locator('#importNotes').setInputFiles(file);await page.locator('.note').waitFor();assert.equal(await page.locator('.note p').textContent(),'Updated');
 await context.setOffline(true);await page.reload();await page.locator('[data-tab="notes"]').click();
 assert.equal(await page.locator('.note h3').textContent(),'Test note');assert.equal(await page.locator('html').getAttribute('dir'),'ltr');
 await page.locator('#language').click();assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 assert.deepEqual(errors,[]);console.log('PASS: bilingual UI, mobile width, water, energy, quiz, local notes, editing, backup export/import, offline refresh and persistence.');
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
