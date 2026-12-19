const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.setDefaultTimeout(2500);try{
p.on('pageerror',e=>console.log(e.message))
await p.goto('file://'+path.resolve('RoboCoach.html'));await p.evaluate(()=>document.fonts.ready);
async function shot(n,width,height){await p.setViewportSize({width,height});await p.screenshot({path:'output/'+n+'.png',fullPage:true})}
await shot('desktop',1440,940);await shot('phone',390,844);await shot('medium',1180,820);await shot('small',834,900);
for(let [id,name] of [[72,'task'],[15,'shift'],[16,'messages'],[17,'settings'],[13,'checkin'],[73,'screenlist'],[31,'quality']]){await p.evaluate(n=>location.hash=n,id);await p.waitForTimeout(70);await shot(name,1366,850)}
}finally{await b.close()}})()
