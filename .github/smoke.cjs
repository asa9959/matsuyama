const {chromium}=require('playwright'),assert=require('assert');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
for(const width of [412,1000,360]){
let p=await b.newPage({viewport:{width,height:890},timezoneId:'Asia/Seoul'}),errors=[];
p.setDefaultTimeout(6000)
p.on('pageerror',e=>{console.log(e);errors.push(e)})
await p.route(/^https?:/,r=>r.request().url()==='http://localhost:3000/'?r.fulfill({path:require('path').resolve(__dirname,'../index.html'),contentType:'text/html'}):r.abort())
await p.goto('http://localhost:3000/')
const l=x=>p.locator(x).first(),c=x=>l(x).click(),check=async()=>{let w=await p.evaluate(()=>document.documentElement.scrollWidth);assert(w<=width+1, 'Horizontal overflow on '+p.url()+' at '+width)}
await check()
if(width<820){assert(!await l('#dayMap iframe').getAttribute('src'));await c('[data-mt]')}
await c('[data-mm=w]');await c('[data-ml="-1"]');assert((await l('#dayMap iframe').getAttribute('src')).includes('+to:'))
await c('#day0 .it .t');assert((await l('#dayMap iframe').getAttribute('src')).includes('&q='))
await c('#day0 .cb');assert(await l('#day0 .it.d').count())
await c('[data-padd]');await l('#pText').fill('검사용');await c('#pform .btn')
await c('li:has-text("검사용") .more');await l('#pText').fill('변경됨');await c('#pform .btn')
await c('li:has-text("변경됨") .more');await c('#pDel');assert(!await l('li:has-text("변경됨")').count());await c('#toast button');assert(await l('li:has-text("변경됨")').count())
await c('[data-t=food]');assert.equal(await p.locator('#foodList li').count(),22)
await c('[data-fa="오즈"]');await c('li:has-text("Shun") .more');await l('#fDay').selectOption('1');await l('#fMeal').selectOption('점심');await c('#fform .btn')
assert(await l('#foodList .offw').isVisible());await c('#foodList .t');assert(await l('#foodMap iframe').isVisible())
await c('[data-t=money]');await c('#eNew');await l('#eDesc').fill('테스트');await l('#eAmt').fill('1200');await c('#eSave');await c('[data-eed]');await l('#eAmt').fill('1300');await c('#eSave');await c('[data-del]')
await c('[data-t=info]');await c('.isec summary');await c('[data-fl]');await c('#flform .pcancel');await c('[data-k=train] summary');await c('[data-k=sh] summary')
await c('#zBtn');await c('#zBtn')
for(let t of ['info','money','food','plan']){await c('[data-t='+t+']');await check()}
await c('[data-padd]');await check();await c('#pform .pcancel')
await p.clock.setFixedTime(new Date('2027-01-07T08:00:00+09:00'));await p.reload();await check()
assert(await l('#day1.today').count());await c('[data-tg="0"]');assert(await l('#day0 .cb').isVisible());await c('[data-tg="0"]');assert(!await l('#day0 .cb').isVisible());assert.equal(await p.locator('.uwag .nx').count(),3)
assert(!errors.length);console.log(width,'OK');await p.close()
}
await b.close()})().catch(e=>{console.error(e);process.exit(1)})
