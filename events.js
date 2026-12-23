function open(title,body){
 if(!D.open)resumeFocus=document.activeElement;
 D.innerHTML='<div class="dtop"><h2 tabindex="-1" id="modalTitle">'+esc(title)+'</h2>'+sq('close','x','Close')+'</div><div class="stack">'+body+'</div>';
 if(!D.open)D.showModal();$('#modalTitle').focus();D.scrollTop=0
}
function close(){D.close();if(resumeFocus?.isConnected)resumeFocus.focus({preventScroll:true});else if(resumeFocus?.dataset.do){let a=resumeFocus.dataset.do;([...root.querySelectorAll('button')].find(el=>el.dataset.do===a)||$('main')).focus({preventScroll:true})}}
D.addEventListener('cancel',e=>{e.preventDefault();close()});
function announce(text){$('#speak').textContent=text}
function refresh(focus='main'){save();render(focus)}
function page(){
 if(D.open)close();id=Number(location.hash.slice(1));if(!(id>=1&&id<=73&&Number.isInteger(id)))id=14;
 if(id===16)S.read=true;
 selectedDay=4;pendingMood='';save();render('main',true)
}
window.addEventListener('hashchange',page);
function showHelp(key){
 let title='Ask Riley',text='',source='',actions='';
 if(!participant()){
  title=titles[id];text=spec(id).hint;source='Based on this screen preview.';actions=b('close','Return to screen','arrow-left','mainBtn')
 }else if(key==='change'){
 title='What changed today?';text=assigned()?'Your scanning station changed from 02 to 05.\n\nYour start time is still 10:30 AM. Your preparation task is still at station 03.':S.scenario==='empty'?'There’s no shift assigned today. I don’t have an earlier shift to compare.':'I can’t check for changes while your schedule is unavailable.';
 source='Source · Sample schedule and coach update';actions=link(15,'See schedule','calendar-days','mainBtn')+link(16,'Ask Maya','messages-square')
 }else if(key==='step'){
 title=id===72?'Explain this step':'What do I do next?';
 text=assigned()?done()?'Your practice checklist is complete. Take your morning break. Scanning is scheduled for 10:30 AM at station 05.':tasks[S.step][0]+'.\n\n'+tasks[S.step][2]:'I can’t confirm a task from this schedule. Ask Maya before starting work.';
 source=assigned()?'Source · Practice plan and TN Digitization Manual, section 8':'Source · Current schedule status';
 actions=assigned()&&!done()?(id===72?b('close','Back to my step','arrow-left','mainBtn'):link(72,'Show this step','list-checks','mainBtn')):link(15,'Schedule','calendar-days','mainBtn');
 if(assigned()&&!done())actions=b('guide:0','One instruction at a time','list-ordered','mainBtn')+actions.replace('mainBtn','outline');
 actions+=link(16,'Ask Maya','messages-square')
 }else if(key==='write'){
 title='Draft a message';text='Choose what you want to ask Maya, your job coach. You can edit the draft before reviewing it.';source='No message will be sent.';actions=suggestions([['draft:0','Confirm the station','map-pin'],['draft:1','Explain one step','list-ordered'],['draft:2','Ask for a break','coffee']])
 }else if(id===13){
 title='About this check-in';text='Choose the word that fits best, or choose No answer. I won’t select a feeling for you. Your response stays in this demo tab.';source='Source · Demo check-in';actions=b('close','Back to check-in','arrow-left','mainBtn')
 }else if(id===17){
 title='About your settings';text='Focus mode hides the side menu. Larger text increases text size. You can also hide pictures or switch off Riley. These display options apply to this browser.';source='Source · Display preferences';actions=b('close','Back to settings','arrow-left','mainBtn')
 }else{
 title='Ask Riley';text='Choose a question. I can explain this sample plan or help with a draft.';source='Prepared examples only. No live AI connection.';actions=suggestions([['help:step','What do I do next?','list-ordered'],['help:change','What changed today?','calendar-clock'],['help:write','Help me write a message','pen-line']])
 }
 open(title,`<div class="rhead">${riley()}<div><h3>Riley · AI demo</h3><p>Simulated reply · Only on this device</p></div></div><p class="reply">${esc(text)}</p><p class="fine">${source}</p><div class="actions">${actions}</div>`)
}
function showCompare(n){
 if(location.protocol!=='file:'){
  location.href='Compare.html#'+n;
  return;
 }
 const path=shots[n][0];
 open('Original Dev2 capture',`<p>${esc(titles[n])} · ${roleName(n)}</p><img class="original" alt="Original RoboCoach screen for comparison" src="../dev2-page-review-2026-12-18/${path}"><p class="fine">Local reference · ${esc(path)}</p>${id===73?link(n,'Open redesign','arrow-right','mainBtn'):b('close','Back to redesign','arrow-left','mainBtn')}`);
 $('.original').onerror=e=>{e.target.replaceWith('The reference folder is separate. Open this file next to your original capture package to compare.')};
}
function guide(n){
 const parts=[
 ['Look at the cover of the top folder.','Find the folder number.','Check that the number is 04. If it differs, stop and ask Maya.'],
 ['Look at one page.','Check the corners and edges for staples and clips.','Follow the station procedure for removing clips and staples. Ask Maya if you’re unsure.','Repeat this check for each page.'],
 ['Look for a sticky note with writing.','Keep the note with the document.','If it covers text, move it to a clear area on the same page or the back.'],
 ['Lift one page and check for missed items.','Repeat for the other pages.','Follow the metal detection procedure in section 8. If the detector signals, recheck the pages.'],
 ['Check that the pages are in their original order.','Check that the page edges line up.','Ask Maya about any unusual sizes.'],
 ['Review the preparation checks with your coach.','Return to your checklist. Only you decide when to mark a practice step done.']
 ][S.step];
 open('One instruction at a time','<div class="rhead">'+riley()+'<div><h3>Riley · AI demo</h3><p>'+tasks[S.step][0]+'</p></div></div><div class="stack guide"><p>Instruction '+(n+1)+' of '+parts.length+'</p><h3>'+parts[n]+'</h3></div><div class="actions">'+(n?b('guide:'+(n-1),'Previous','arrow-left'):'')+(n<parts.length-1?b('guide:'+(n+1),'Next instruction','arrow-right','mainBtn'):link(72,'Return to task','list-checks','mainBtn'))+'</div>'+b('coachAsk','Draft a question for Maya','pen-line','text')+'<p class="fine">Reading instructions does not mark a step done.</p>')
}
function insertDraft(t){draft+=(draft?' ':'')+t;close();if(id!==16)location.hash='16';else{ $('#draft').value=draft;$('#draft').focus()}}
function scenario(){
 open('Practice schedule',`<p>Choose the sample data shown in My day and Schedule. Your checklist progress stays in place.</p>`+[['assigned','Shift assigned'],['empty','No shift assigned'],['offline','Schedule unavailable']].map(([k,t])=>b('set:'+k,t,k===S.scenario?'check':'calendar-days')).join(''))
}
function timesheet(){open('Practice timesheet','<p>North office · December 14 – 20, 2026</p><p>Assigned shows planned hours. Attended needs an attendance record.</p>'+b('csv','Download assigned hours · CSV','download','mainBtn')+b('attended','Check attended hours','clock-3'))}
function samplePreview(){
 let inputs=[...root.querySelectorAll('input,select')],vals=inputs.map(e=>e.value.trim());
 if(id===67&&(!vals[2]||!vals[3]||vals[2]===vals[3])){$('#duplicate').textContent=(!vals[2]||!vals[3])?'Enter both folder numbers.':'Both folders have the same number. Check the second cover. Your entries are still here.';inputs[!vals[2]?2:3].focus();return}
 if(vals.some(v=>v===''||v==='Choose…')){open('Details needed','<p>Complete each field to preview the record. Your entries are still here.</p>'+b('close','Return to form'));return}
 open('Review example','<h3>'+titles[id]+'</h3>'+inputs.map((e,i)=>'<p>'+esc(e.parentElement.firstChild.nodeValue)+' · <b>'+esc(vals[i])+'</b></p>').join('')+'<p>This is a preview only. Nothing has been submitted, approved or uploaded.</p>'+b('close','Back to details','arrow-left','mainBtn'))
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(a&&D.open)close();
 const target=e.target.closest('[data-do]');if(!target)return;
 const [act,k]=target.dataset.do.split(':'),n=Number(k);
 switch(act){
 case 'skip':$('main').focus();break;
 case 'menu':open('Menu',nav());break;
 case 'close':close();break;
 case 'comfort':open('Display settings','<div class="stack prefs">'+comfort()+'</div>'+link(17,'All settings','sliders-horizontal','text'));break;
 case 'profile':open('RoboCoach demo','<p>Alex Morgan is a fictional participant. Tasks, schedules and conversations are practice examples. Riley uses prepared answers. No information goes to a server.</p>'+link(73,'Explore all screens','layout-grid')+b('scenario','Change practice schedule','calendar-days')+(shots[id]?b('original','Compare with original','eye'):'')+b('reset','Reset the demo','undo-2','text'));break;
 case 'toggle':{
 S[k]=!S[k];target.setAttribute('aria-checked',S[k]);save();render(D.open?'':'main');
 if(!D.open){const el=[...root.querySelectorAll('[data-do="toggle:'+k+'"]')].find(e=>e.offsetWidth);el?.focus({preventScroll:true})}
 announce((k==='focus'?'Focus mode':target.innerText.split('\n')[0])+(S[k]?' on':' off'));break}
 case 'rest':open('Take a break',`<div class="pause">${I('coffee')}<h2>Take your time</h2><p>${assigned()&&!done()?'You paused at step '+(S.step+1)+' · '+tasks[S.step][0]+'.':'Your place is kept in this tab.'}</p></div><p>No timer is running. This does not change your shift or attendance.</p>${b('close','Resume where I left off','play','mainBtn')}`);break;
 case 'overview':open('Prepare documents',taskList()+link(72,done()?'Review task':'Continue task','arrow-right','mainBtn'));break;
 case 'event':{let [time,name,ic,c,d,dest]=schedule()[n];
 open(name,tile(ic)+`<p>${time} · ${d}</p>`+(n===3?'<p>The start time is unchanged. Use station 05 instead of station 02.</p>':'')+(dest?link(dest,n?'View task':'Check-in options','arrow-right','mainBtn'):n===2?b('rest','Take a break','coffee','mainBtn'):link(16,'Ask my coach','messages-square','mainBtn')));break}
 case 'step':S.step=Math.min(tasks.length,S.step+1);refresh('.work h2');announce(done()?'Checklist complete':tasks[S.step][0]);break;
 case 'undo':S.step=Math.max(0,S.step-1);refresh('main');announce(tasks[S.step][0]);break;
 case 'riley':case 'help':showHelp(k);break;
 case 'guide':guide(n);break;
 case 'coachAsk':insertDraft('Hi Maya, could you help me with this step? “'+tasks[S.step][0]+'”');break;
 case 'phrase':insertDraft(phrases[n]);break;
 case 'draft':insertDraft([assigned()?'Hi Maya, can you confirm I should go to station 05 for scanning at 10:30 AM?':'Hi Maya, could you confirm my next shift?','Hi Maya, could you show me the next step one instruction at a time?','Hi Maya, could I take a short break?'][n]);break;
 case 'review':if(!draft.trim()){$('#msgError').textContent='Write a message or choose a quick message first.';$('#draft').focus();break}
 open('Review your message','<p>To Maya Chen · Job coach</p><p class="bubble">'+esc(draft)+'</p><p>This adds a message to the practice conversation only. No one will receive it.</p>'+b('local','Add to practice chat','check','mainBtn')+b('close','Keep editing','pencil'));break;
 case 'local':chatLog.push(draft);draft='';close();render('#draft');$('.thread').scrollTop=$('.thread').scrollHeight;announce('Added to practice chat');break;
 case 'mood':pendingMood=moods[n];render('[data-do="mood:'+k+'"]');break;
 case 'saveMood':if(!pendingMood&&!S.mood){$('#moodState').textContent='Choose a word or select No answer first.';break}S.mood=pendingMood||S.mood;render('main');announce('Practice check-in recorded.');break;
 case 'day':selectedDay=n;render('[data-do="day:'+k+'"]');announce('Showing '+days[n]);break;
 case 'scenario':scenario();break;
 case 'set':S.scenario=k;close();save();if(id===15||id===14)render('main');else location.hash=14;break;
 case 'timesheet':timesheet();break;
 case 'attended':open('Attendance unavailable','<p>There is no attendance record in this demo. Assigned times are still available.</p>'+b('timesheet','Back to timesheet'));break;
 case 'csv':{const csv='Date,Office,Start,End,Type\r\n'+(assigned()?'2026-12-18,North office,09:00,12:00,Sample assignment\r\n':'');if(S.scenario==='offline'){open('Schedule unavailable','<p>Could not confirm the assigned hours. No file was created.</p>');break}
 let url=URL.createObjectURL(new Blob([csv],{type:'text/csv'})),el=document.createElement('a');el.href=url;el.download='RoboCoach-practice.csv';el.click();setTimeout(()=>URL.revokeObjectURL(url),1000);break}
 case 'support':open('Help contact','<p>Your selected practice contact is '+esc(S.contact)+'. Choosing a contact does not share messages or check-ins.</p>'+b('close','Back to settings'));break;
 case 'reset':open('Reset this demo?','<p>This clears your local preferences, sample progress and practice messages.</p>'+b('clear','Reset demo','refresh-cw','mainBtn')+b('close','Cancel'));break;
 case 'clear':S=newState();chatLog=[];draft='';scope='All screens';pendingMood='';close();save();location.hash='14';page();break;
 case 'original':showCompare(n||id);break;
 case 'preview':samplePreview();break;
 case 'scan':open('Practice station scan','<p>Simulate a station response. Your camera will stay off.</p>'+b('result:ok','Code matches','check')+b('result:bad','Wrong station','circle-alert'));break;
 case 'result':close();$('#scanResult').textContent=k==='ok'?'Sample station matched. No real station has been activated.':'That code belongs to another station. Check the sign and scan your assigned station code again.';break;
 }
});
document.addEventListener('input',e=>{
 const el=e.target;if(el.id==='draft'){draft=el.value;$('#msgError').textContent=''}
 if(el.id==='find')$('#gallery').innerHTML=gallery(el.value);
 if(el.id==='customer')$('#matches').innerHTML='north archive na04 hello@example.org'.includes(el.value.toLowerCase().trim())?rows([[id===26?66:68,'North Archive','Customer code NA04']]):'<p>No matching customer. Check the code or email before adding a record.</p>'
});
document.addEventListener('change',e=>{
 let el=e.target;
 if(el.id==='scope'){scope=el.value;$('#gallery').innerHTML=gallery($('#find').value)}
 if(el.id==='contact'){S.contact=el.value;save()}
 if(el.closest('#dependent')){
 const fields=[...document.querySelectorAll('#dependent select')],index=fields.indexOf(el);
 for(let j=index+1;j<fields.length;j++){fields[j].selectedIndex=0;fields[j].disabled=!(j===index+1&&el.selectedIndex)}
 let missing=fields.find(f=>!f.selectedIndex);$('#dependent button').disabled=!!missing;$('#pick').textContent=missing?'Select '+missing.parentElement.firstChild.nodeValue.toLowerCase()+' to continue.':'Ready to review. Nothing has been submitted.'
 }
});
page();
