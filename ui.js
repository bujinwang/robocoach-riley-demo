const $=s=>document.querySelector(s), D=$('dialog'), root=$('#shell');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I=(name,cl='')=>`<svg aria-hidden="true" class="icon ${cl}"><use href="#i-${name}"/></svg>`;
const b=(action,label,ic='',cl='outline')=>`<button type="button" class="${cl}" data-do="${action}">${ic?I(ic):''}${label}</button>`;
const link=(id,label,ic='',cl='outline')=>`<a href="#${id}" class="${cl}">${ic?I(ic):''}${label}</a>`;
const opts=(arr,sel)=>arr.map(a=>`<option ${sel===a?'selected':''}>${esc(a)}</option>`).join('');
const tile=(n,t='blue')=>`<span class="tile ${t}">${I(n)}</span>`;
const sq=(a,ic,name)=>`<button data-do="${a}" class="square" aria-label="${name}">${I(ic)}</button>`;
const toggle=(id,name,desc='')=>`<button class="switch" data-do="toggle:${id}" role="switch" aria-checked="${!!S[id]}"><span>${name}${desc?'<small>'+desc+'</small>':''}</span><i></i></button>`;
const logo=`<svg width="39" height="39" viewBox="0 0 44 44" aria-hidden="true"><path stroke="#315fc2" stroke-width="3" d="M22 6v6"/><circle cx="22" cy="6" r="3.5" fill="#315fc2"/><rect y="19" width="44" height="11" rx="5" fill="#86aceb"/><path fill="#295cc8" d="M4 21q0-10 11-10h14q11 0 11 11v4q0 10-11 10h-9l-9 6v-7Q4 33 4 26Z"/><rect x="10" y="17" width="24" height="13" rx="6.5" fill="white"/><path d="M17.6 22v3m8.8-3v3" stroke="#174797" stroke-linecap="round" stroke-width="3.3"/></svg>Robo<span>Coach</span>`;
const riley=(cl='')=>`<img class="riley ${cl}" src="${avatar}" alt="">`;
const key='RoboCoach-Riley-demo-2', newState=()=>({step:1,focus:false,large:false,plain:false,contrast:false,ai:true,mood:'',read:false,contact:'Maya Chen',scenario:'assigned'});
let S=newState(),stored=true;
try{Object.assign(S,JSON.parse(localStorage.getItem(key)||'{}'))}catch{stored=false}
function save(){try{localStorage.setItem(key,JSON.stringify({...S,mood:""}))}catch{stored=false}}
let id=14,selectedDay=4,draft='',chatLog=[],pendingMood='',resumeFocus,scope='All screens';
const tasks=[
['Check the folder number','Match the number on the cover page to folder 04. Keep the folders in order.','Read the number on the top folder. If it isn’t 04, stop and ask your coach.'],
['Check for staples and clips','Look through the pages for staples, paper clips and binder clips. Follow your station procedure to remove them.','Look at one page at a time. Check the corners and edges. Ask your coach if you are unsure about removing anything.'],
['Check the sticky notes','Keep notes with writing. Check that each note leaves the text underneath readable.','If a note covers text, move it to a clear space or the back of the page. Keep it with the same document.'],
['Check every page','Lift each page to check for missed items. Follow the metal detection check at your station.','Follow section 8 of the manual. If the detector signals, check the pages again before continuing.'],
['Check the page order','Check that the pages are aligned and in order. Ask your coach about any unusual page sizes.','Compare the page order against the original. Follow your station instructions for different sizes.'],
['Review the folder','Confirm the required preparation checks at your station with your coach. This demo only completes the practice checklist.','This is a practice checklist. Finishing it does not mark any real folder as fully prepared.']
];
const done=()=>S.step>=tasks.length;
const assigned=()=>S.scenario==='assigned';
const schedule=()=>[
 ['9:00 AM','Daily check-in','smile','green','Review your check-in. You can choose No answer.',13],
 ['9:15 AM','Prepare documents','folder-open','blue','Station 03 · Folder 04',72],
 ['10:15 AM','Morning break','coffee','amber','Take a break until 10:30 AM.',0],
 ['10:30 AM','Scan documents','scan-line','violet','Scanning room · Station 05',0]
];
const roleName=n=>shots[n]?.[2].replace(/\b\w/g,s=>s.toUpperCase())||'Participant';
const group=n=>n===1?'Sign in':n<22||n>=60&&n<=64?roleName(n):n<=37||n>=65&&n!==68?'TNDS':n<=49||n===68?'Film digitization':n<=53?'QA Testing':n<=55?'Data entry':'Body Cam';
const userPages=[13,14,15,16,17,72], participant=()=>userPages.includes(id);
const heading=(text,sub='',buttons='')=>`<div class="heading"><div><h1>${text}</h1>${sub?'<p>'+sub+'</p>':''}</div>${buttons?'<div class="actions">'+buttons+'</div>':''}</div>`;
const tools=()=>toggle('focus','Focus mode')+b('rest','Take a break','coffee');
const messages=()=>S.read?'':'<span class="unread" aria-label="1 unread">1</span>';
function nav(){
 let tabs=participant()?[[14,'My day','house'],[15,'Schedule','calendar-days'],[72,'My tasks','list-checks'],[16,'Messages','messages-square'],[13,'Check-in','smile']]:[[14,'My day','house'],[73,'All screens','layout-grid'],...[2,5,9,18,22,38,50,54,56].map(n=>[n,group(n),n<22?'users':'folder-open'])];
 return `<div class="navbody"><a href="#14" class="brand" aria-label="RoboCoach home">${logo}</a>
 <nav aria-label="Workspace">${tabs.map(([n,t,ic])=>`<a href="#${n}" ${id===n||(n!==73&&id!==73&&!participant()&&group(id)===group(n))?'aria-current="page"':''}>${I(ic)}${t}${n===16?messages():''}</a>`).join('')}
 ${S.ai&&id!==73?b('riley','Ask Riley','sparkles','askLink'):''}</nav>
 <div class="navfoot">${participant()?link(73,'Explore demo','layout-grid',''):''}${link(17,'Settings','sliders-horizontal',id===17?'selected':'')}
 ${b('profile',`<span class="userpic">${participant()?'AM':'RC'}</span><span>${participant()?'Alex Morgan':'RoboCoach'}<small>${participant()?'Participant':id===73?'Demo':roleName(id)}</small></span>${I('chevron-down')}`,'','profile')}</div></div>`
}
function navHTML(){
 return `<div class="mobilebar">${sq('menu','menu','Open menu')}<a href="#14" class="brand">${logo}</a>${S.ai&&id!==73?'<button class="assistChip" data-do="riley" aria-label="Ask Riley">'+I('sparkles')+'<span>Ask Riley</span></button>':''}${sq('comfort','sliders-horizontal','Display settings')}</div>
 <aside>${nav()}</aside>`
}
function weekList(full=false){
 if(!assigned())return missing();
 return `<ol class="timeline">${schedule().map(([time,name,ic,c],i)=>{
 let isNow=i===(done()?2:1),past=i===0||i===1&&done();
 return `<li><button class="event ${isNow?'current':''}" data-do="event:${i}" ${isNow?'aria-current="step"':''}><span class="hour">${time}</span><span class="node ${past?'past':''}">${past?I('check'):''}</span><span class="activity">${I(ic)}<span>${name}${full?'<small>'+['My check-in','Station 03','15 minutes','Station 05'][i]+'</small>':''}</span></span>${isNow?'<span class="pill">Now</span>':past?'<span class="sr">Done</span>':i===3&&full?'<span class="amber pill">Changed</span>':I('chevron-right','small')}</button></li>`
 }).join('')}</ol>`
}
function missing(){return `<div class="stack">${tile('calendar-days')}<h2>${S.scenario==='empty'?'No shift assigned today':'Schedule unavailable'}</h2><p>${S.scenario==='empty'?'There’s no shift on your plan for today. You can ask your job coach about future shifts.':'I can’t confirm today’s assignments. Check with your job coach before starting work.'}</p><div class="actions">${link(16,'Message my coach','messages-square')}${b('scenario','Change demo data','settings-2','text')}</div></div>`}
function suggestions(questions){return `<div class="suggestions">${questions.map(([a,t,ic])=>b(a,`<span>${t}</span>${I('chevron-right','small')}`,ic,'suggestion')).join('')}</div>`}
function aiBox(){
 return S.ai?`<section class="panel assistant"><div class="rhead">${riley()}<div><h2>Ask Riley</h2><p>AI assistant · Demo</p></div></div>
 ${suggestions([['help:step','What do I do next?','list-ordered'],['help:change','What changed today?','calendar-clock'],['help:write','Help me write a message','pen-line']])}</section>`:
 `<section class="panel stack supportBox"><h2>Support</h2><p>AI help is off. You can still review the steps or contact your coach.</p>${link(16,'Message my coach','message-circle')}${link(17,'Change preferences','settings-2','text')}</section>`
}
function home(){
 let hero=assigned()?`<section class="hero">${illustration}<div class="eyeline"><span class="pill"><i></i>${done()?'Break':'Now'}</span>${done()?'10:15 – 10:30 AM':'9:15 – 10:15 AM'}</div>
 <h2>${done()?'Morning break':'Prepare documents'}</h2><div class="meta">${done()?I('coffee')+'15 minutes':I('map-pin')+'Station 03 <span class="divider"></span>'+I('folder-open')+'Folder 4 of 9'}</div>
 <div class="actions">${done()?b('rest','Take a break','coffee','mainBtn')+b('event:3','Preview scanning'):link(72,'Continue task '+I('arrow-right'),'','mainBtn')+b('overview','View steps','list-checks','light')}</div></section>
 ${b(done()?'event:3':'event:2',`<strong>Up next</strong>${I(done()?'scan-line':'coffee')}<span>${done()?'Scan documents':'Morning break'}</span><span class="after">${done()?'10:30 AM':'10:15 AM'}</span>${I('chevron-right')}`,'','next')}`:`<section class="panel">${missing()}</section>`;
 return heading('Good morning, Alex '+I('sun','sun'),'Friday, December 18, 2026',tools())+
 `<div class="feature">${hero}</div><div class="below"><section class="panel agenda"><div class="line"><h2>Today’s schedule</h2>${link(15,'View week '+I('chevron-right','small'),'','text')}</div>${weekList()}</section>${aiBox()}</div>`
}
function taskList(){return `<ol class="steps">${tasks.map(([t],i)=>`<li class="${i===S.step?'active':''}"><span>${i<S.step?I('check'):i+1}</span>${esc(t)} ${i===S.step?'<small>Now</small>':''}</li>`).join('')}</ol>`}
function tasksPage(){
 return heading('Prepare documents','Station 03 · Folder 4 of 9',tools())+(!assigned()?`<div class="panel">${missing()}</div>`:
 `<div class="below taskpage"><section class="panel stack work"><span class="eyeline">${done()?'Checklist complete':'Step '+(S.step+1)+' of '+tasks.length}</span>
 <div class="bars">${tasks.map((t,i)=>'<i class="'+(i<S.step?'filled':i===S.step?'half':'')+'"></i>').join('')}</div>
 <h2 tabindex="-1">${done()?'Folder review finished':tasks[S.step][0]}</h2><p>${done()?'Your practice checklist is complete. Your next scheduled activity is a break.':tasks[S.step][1]}</p>
 ${S.ai&&!done()?b('help:step','Riley, explain this step','sparkles','askLink'):''}
 <div class="actions">${done()?link(14,'Back to my day','house','mainBtn'):b('step',S.step===tasks.length-1?'Finish practice':'Mark step done','check','mainBtn')}${S.step?b('undo','Back one step','undo-2'):''}</div>
 <div class="note">${I('info')}<span>Practice only · Based on the TN Digitization Manual, section 8. Follow the full procedure at your station.</span></div>
 ${link(16,'Ask my job coach','messages-square','text')}</section><section class="panel stack"><h2>All steps</h2>${taskList()}<p>After this task · Morning break</p></section></div>`)
}
const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function schedulePage(){
 return heading('Schedule','December 14 – 20, 2026',b('timesheet','Timesheet','download'))+
 `<div class="panel stack"><div class="days">${days.map((d,i)=>b('day:'+i,d+'<strong>'+(14+i)+'</strong>','',i===selectedDay?'day mainBtn':'day')).join('')}</div>
 <div class="line"><h2>${selectedDay===4?'Today':days[selectedDay]+', December '+(14+selectedDay)}</h2>${b('scenario','Demo data','settings-2','text')}</div>
 ${selectedDay!==4?'<p>No shifts in this example for this day.</p>':!assigned()?missing():`<div class="note change">${I('calendar-clock')}<span>Scanning moved from station 02 to <b>station 05</b>. The start time is still 10:30 AM.</span>${S.ai?b('help:change','Ask Riley','sparkles','text'):''}</div>${weekList(true)}`}
 </div>`
}
function chat(){
 return heading('Messages','Practice conversation · Messages stay on this page.')+`<div class="below chat"><div class="panel stack">
 <div class="person"><span class="userpic">MC</span><div><h2>Maya Chen</h2><p>Job coach</p></div></div>
 <div class="thread"><p class="bubble">Good morning, Alex. ${assigned()?'We’ll use station 05 for scanning today instead of station 02. See you at 10:30 AM.':'Let me know if you need help with your schedule.'}</p>${chatLog.map(t=>'<p class="bubble mine">'+esc(t)+'</p>').join('')}</div>
 <label>Message to Maya Chen<textarea id="draft" rows="3" maxlength="1000" placeholder="Write a message…">${esc(draft)}</textarea></label>
 <div class="actions">${b('review','Review message','message-circle','mainBtn')}${S.ai?b('help:write','Help me reply','sparkles','askLink'):''}</div><p id="msgError" role="alert"></p></div>
 <div class="panel stack"><h2>Quick messages</h2><p>Select a message to add it to your draft.</p>${phrases.map((s,i)=>b('phrase:'+i,s,'plus','suggestion')).join('')}</div></div>`
}
const phrases=['Could you show me one step at a time?','I need a quiet place to work.','Could I have more time?','I need a short break.'];
const moods='Calm Excited Silly Content Anxious Unmotivated Sad Angry Confused Tired Overwhelmed Sick Frustrated Indifferent'.split(' ').concat('No answer');
function mood(){
 return heading('Daily check-in','This practice response stays in this tab. Riley won’t use it.')+
 `<div class="panel stack"><h2>How are you feeling today?</h2><p>Choose one word, or select “No answer”.</p><div class="moods">${moods.map((m,i)=>`<button data-do="mood:${i}" aria-pressed="${m===(pendingMood||S.mood)}" class="outline">${m===(pendingMood||S.mood)?I('check'):''}${m}</button>`).join('')}</div>
 <div class="actions">${b('saveMood','Confirm check-in','check','mainBtn')}${link(14,'Back to my day','','text')}</div><p id="moodState" role="status">${S.mood?'Practice response recorded here · '+esc(S.mood):''}</p></div>`
}
function settings(){return heading('Settings','Choose how RoboCoach looks and how much help you want.')+
 `<div class="below"><div class="panel stack prefs"><h2>Display preferences</h2>${comfort()}<p>${stored?'Display options and practice progress are saved in this browser.':'Browser storage is unavailable. Keep this tab open.'}</p></div>
 <div class="panel stack prefs"><h2>Support</h2>${toggle('ai','Riley AI assistance','Examples run locally. No personal data is sent.')}
 <label>Help contact<select id="contact">${opts(['Maya Chen','Jordan Lee'],S.contact)}</select></label>
 ${b('support','Contact options','heart-handshake')}${b('scenario','Practice schedule data','calendar-clock')}${b('reset','Reset this demo','refresh-cw','text')}</div></div>`}
function comfort(){return toggle('large','Larger text')+toggle('contrast','Stronger contrast')+toggle('plain','Hide illustrations')+toggle('focus','Focus mode','Hide side navigation and secondary panels.')}
function render(focus='',move=false){
 document.documentElement.className=['plain','large','contrast'].filter(k=>S[k]).join(' ')+(S.focus&&participant()?' focused':'');
 const content=({13:mood,14:home,15:schedulePage,16:chat,17:settings,72:tasksPage,73:explore})[id]?.()||redesign(id);
 root.innerHTML=navHTML()+'<main tabindex="-1"><div class="content">'+(S.focus&&participant()?'<div class="line focusbar">'+link(14,'My day','house','text')+b('toggle:focus','Exit focus mode','panel-left-close')+'</div>':'')+content+'</div></main>';
 document.title=$('h1').innerText+' · RoboCoach';
 if(focus)($(focus)||$('main')).focus({preventScroll:true});
 if(move)window.scrollTo(0,0)
}
