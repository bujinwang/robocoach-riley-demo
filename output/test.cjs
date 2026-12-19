const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),fs=require('fs');
(async()=>{
const browser=await chromium.launch(),p=await browser.newPage({viewport:{width:1440,height:940}}),errors=[],issues=[];
p.setDefaultTimeout(3000);p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push('Network: '+r.url())});
const act=async k=>p.locator((await p.locator('dialog[open]').count()?'dialog ':'')+'[data-do="'+k+'"]:visible').first().click(), go=async n=>{await p.evaluate(n=>{location.hash=n},n);await p.waitForFunction(n=>id===n,n)};
const snap=async n=>p.screenshot({path:'output/'+n+'.png',fullPage:true});
try{
await p.goto('file://'+path.resolve('RoboCoach.html'));await p.evaluate(()=>document.fonts.ready);
await p.addScriptTag({path:'output/node_modules/axe-core/axe.min.js'});
let report=[];
async function audit(name){const res=await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']});return r.violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])});if(res.length)console.log(name,res);report.push([name,res])}
await audit('home');await act('help:change');await snap('riley');await audit('Riley');await p.keyboard.press('Escape');
await act('toggle:focus');assert(!await p.locator('aside').isVisible());await act('toggle:focus');
await p.locator('main [href="#72"]').click();await act('help:step');await act('close');await act('step');await act('rest');await act('close');await p.reload();assert.match(await p.locator('.work h2').innerText(),/sticky/);await act('undo');
for(let i=0;i<5;i++)await act('step');await go(14);assert.match(await p.locator('.hero h2').innerText(),/Morning break/);
await go(15);await act('scenario');await act('set:offline');await go(14);await act('help:change');assert.match(await p.locator('.reply').innerText(),/can’t/);await act('close');await act('scenario');await act('set:empty');assert.match(await p.locator('main').innerText(),/No shift assigned/);await act('scenario');await act('set:assigned');await act('help:write');await act('draft:0');await p.waitForSelector('#draft');assert.match(await p.inputValue('#draft'),/station 05/);await act('review');await act('local');assert.equal(await p.locator('.mine').count(),1);
await go(13);await act('mood:14');await act('saveMood');assert(!await p.evaluate(()=>localStorage.getItem(key).includes('No answer')));
await go(17);await act('toggle:ai');await go(14);assert(!await p.locator('text=Ask Riley').count());await go(17);await act('reset');await act('clear');
await go(31);for(const s of await p.locator('#dependent select').all())await s.selectOption({index:1});await act('preview');assert.match(await p.locator('dialog').innerText(),/Box 12/);await act('close');
await go(67);for(let [i,t] of ['Friday','12','04','04'].entries()) await p.locator('main input').nth(i).fill(t);
await act('preview');assert.match(await p.locator('#duplicate').innerText(),/same/);await p.locator('main input').nth(3).fill('05');await act('preview');await act('close');
await go(73);assert.equal(await p.locator('.entry').count(),71);await p.fill('#find','Scanning');assert(await p.locator('.entry').count()>0);
console.log('All journey checks passed.');
await p.addScriptTag({path:'output/node_modules/axe-core/axe.min.js'});
for(const w of [1440,1024,390,320]){
 await p.setViewportSize({width:w,height:900});
 for(let i=1;i<=73;i++){
 await go(i);
 let bad=await p.evaluate(()=>[...document.querySelectorAll('main,nav,aside,.hero,.panel,.navbody,.mobilebar,body,.event,.entry,select,.days,.line')].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>[e.className,e.clientWidth,e.scrollWidth]));
 if(bad.length)issues.push([i,w,bad]);
 if(w===1440){if(i<72) {
 await p.evaluate(n=>showCompare(n),i);await p.waitForFunction(()=>document.querySelector('.original')?.naturalWidth>0);await act('close');}
 if([1,3,13,15,16,17,24,28,31,35,67,72,73].includes(i))await audit('screen '+i);
 }
 }
}
for(const w of [320,390,768,1024,1366]){
await p.setViewportSize({width:w,height:844});
await p.evaluate(()=>{S.large=true;S.contrast=true;render()});
for(let n of [14,15,16,13,72,17,31,73]){
await go(n);let bad=await p.evaluate(()=>[...document.querySelectorAll('main,nav,aside,.hero,.panel,.navbody,.mobilebar,body,.event,.entry,select,.days,.line')].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>[e.className,e.clientWidth,e.scrollWidth]));if(bad.length)issues.push([n,'large'+w,bad]);
if(w===320&&n===14)await snap('large')}
}
fs.writeFileSync('output/results.json',JSON.stringify({report,errors,issues},null,2));console.log('errors',errors,'overflow',issues.length,JSON.stringify(issues.slice(0,12)));
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
