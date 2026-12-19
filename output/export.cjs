const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch();const p=await browser.newPage({viewport:{width:1440,height:940}});
p.setDefaultTimeout(3500);
const go=async n=>{await p.evaluate(n=>location.hash=n,n);await p.waitForFunction(n=>id===n,n);await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(el=>el.decode()))})}
const act=async k=>p.locator((await p.locator('dialog[open]').count()?'dialog ':'')+'[data-do="'+k+'"]:visible').first().click();
try{
await p.goto('file://'+path.resolve('RoboCoach.html'));fs.mkdirSync('redesigned',{recursive:true});
const pages=await p.evaluate(()=>all.map(n=>[group(n),titles[n],shots[n][0],n>=13&&n<=17?[
'Riley explains the choices without choosing a feeling. The user can decline to answer.',
'Riley offers one instruction at a time, explains a station change or helps draft a message. The day plan remains available with AI off.',
'Riley distinguishes a location change from a time change. If schedule data is missing, the assistant says what it cannot confirm.',
'Riley can draft a question. The participant chooses the words, checks the recipient and reviews the message before adding it to the practice chat.',
'The participant controls text size, contrast, illustrations, focus mode and whether Riley is available.'
][n-13]:spec(n).hint]));
for(let n=1;n<=71;n++){
 await go(n);
 await p.screenshot({path:'redesigned/'+n+'.png',fullPage:true})
}
fs.writeFileSync('Compare.html',fs.readFileSync('compare.template','utf8').replace('/*PAGES*/',()=>JSON.stringify(pages)));
await go(72);await act('help:step');await act('guide:0');await act('guide:1');await p.screenshot({path:'output/guide.png'});await act('coachAsk');await p.waitForSelector('#draft');assert.match(await p.inputValue('#draft'),/staples/);
await go(14);await act('toggle:focus');await p.screenshot({path:'output/focus.png'});await act('toggle:focus');
await go(73);await act('original:14');await p.locator('.original').waitFor();await p.keyboard.press('Escape');
await p.goto('file://'+path.resolve('Compare.html'));await p.waitForSelector('img');await p.evaluate(()=>Promise.all([...document.images].map(e=>e.decode())));await p.screenshot({path:'output/beforeAfter.png',fullPage:true});
for(let i=1;i<=71;i++){
 await p.selectOption('select',''+i);await p.evaluate(()=>Promise.all([...document.images].map(e=>e.decode())));assert.equal(await p.locator('#go').getAttribute('href'),'RoboCoach.html#'+i)
}
console.log('All pairs loaded. Step guide and draft checks passed.')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
