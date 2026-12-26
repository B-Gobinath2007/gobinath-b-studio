import {preview} from 'vite'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1'}})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
for(const width of [1366,390,320,768]){
const page=await browser.newPage({viewport:{width,height:850},hasTouch:width<800})
page.setDefaultTimeout(6500)
page.on('pageerror',console.error)
if(width===320)await page.addInitScript(()=>HTMLCanvasElement.prototype.getContext=()=>null)
await page.goto(server.resolvedUrls.local[0])
await page.waitForSelector('h1')
await page.waitForTimeout(950)
console.log(width,await page.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('h1').offsetHeight,document.querySelector('canvas')?.width]))
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.images].every(i=>i.naturalWidth)&&[...document.links].every(a=>!a.hash||document.getElementById(a.hash.slice(1)))))
if(width===320)assert.equal(await page.locator('canvas').count(),0)
if(width===768||width===320){await page.close();continue}
const knot=page.locator('.knot')
if(width<800)await knot.tap();else await knot.hover()
await page.emulateMedia({reducedMotion:'reduce'})
if(width<800)await page.click('.hamb')
await page.click('nav a[href="#Projects"]')
await page.click('[aria-label="Toggle theme"]')
await page.waitForSelector('.night')
await page.getByRole('button',{name:'Data Analytics',exact:true}).click()
assert.equal(await page.locator('#Projects article').count(),1)
await page.click('#Projects article button')
await page.waitForSelector('dialog[open]')
await page.keyboard.press('Escape')
await page.locator('#Services article a').first().click()
assert.equal(await page.inputValue('[name=Service]'),'Website Development')
await page.click('form button')
assert.equal(await page.locator('form').evaluate(f=>f.checkValidity()),false)
await page.fill('[name=Name]','Test')
await page.fill('[name=Email]','test@example.org')
await page.fill('[name=Project]','Build a landing page')
await page.click('form button')
await page.waitForSelector('[aria-label="Email draft"]')
await page.close()
}
}finally{await browser.close();server.httpServer.close()}
