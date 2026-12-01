/* StudentOS Public — vanilla JS, localStorage only, no external deps */
'use strict';
var KEY = 'studentos-public-v1';
function uid(){ return 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function $(sel, root){ return (root||document).querySelector(sel); }
function $all(sel, root){ return Array.prototype.slice.call((root||document).querySelectorAll(sel)); }
function todayStr(d){ d=d||new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function fmtDate(s){ if(!s) return ''; var d=new Date(s+'T12:00:00'); return d.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}); }
function toast(msg){ var w=$('#toasts'); var t=document.createElement('div'); t.className='toast'; t.textContent=msg; w.appendChild(t); setTimeout(function(){ t.remove(); },2600); }

var SUBJECTS = [
  {id:'math', name:'Mathematics', color:'lav', icon:'∑', chapters:['Number Systems','Algebra Basics','Linear Equations','Geometry: Triangles','Trigonometry Intro','Statistics','Probability','Mensuration']},
  {id:'phys', name:'Physics', color:'blue', icon:'⚛', chapters:['Motion','Force & Laws','Work & Energy','Sound','Light: Reflection','Electricity','Magnetism','Sources of Energy']},
  {id:'chem', name:'Chemistry', color:'mint', icon:'⚗', chapters:['Matter Around Us','Atoms & Molecules','Structure of Atom','Chemical Reactions','Acids, Bases & Salts','Metals & Non-Metals','Carbon Compounds','Periodic Table']},
  {id:'bio', name:'Biology', color:'mint', icon:'🌱', chapters:['Life Processes','Control & Coordination','Reproduction','Heredity & Evolution','Our Environment','Food & Nutrition','Human Body Systems','Ecosystems']},
  {id:'eng', name:'English', color:'yellow', icon:'✎', chapters:['Reading Comprehension','Grammar: Tenses','Writing: Essays','Writing: Letters','Poetry Analysis','Prose & Stories','Vocabulary Builder','Speaking Practice']},
  {id:'cs', name:'Computer Science', color:'lav', icon:'💻', chapters:['Python Basics','Variables & Data Types','Conditionals','Loops','Functions','Lists & Dictionaries','File Handling','Intro to Databases']}
];

function seedData(){
  var t = todayStr();
  function dOff(n){ var d=new Date(); d.setDate(d.getDate()+n); return todayStr(d); }
  return {
    version: 1, createdAt: t,
    prefs: { theme: 'light', focusMinutes: 25 },
    subjects: SUBJECTS.map(function(s){ return { id:s.id, name:s.name, color:s.color, icon:s.icon,
      chapters: s.chapters.map(function(c,i){ return { id:s.id+'-c'+i, title:c, done: i<2 }; }) }; }),
    tasks: [
      {id:uid(), title:'Revise Physics — Motion notes', subject:'phys', date:t, done:false, priority:'high'},
      {id:uid(), title:'Finish Maths worksheet: Linear Equations', subject:'math', date:t, done:false, priority:'medium'},
      {id:uid(), title:'Read Biology chapter: Life Processes', subject:'bio', date:dOff(1), done:true, priority:'medium'},
      {id:uid(), title:'Practise English essay — 300 words', subject:'eng', date:dOff(2), done:false, priority:'low'}
    ],
    events: [
      {id:uid(), title:'Maths study block', date:t, start:'09:00', end:'10:30', color:'lav', repeat:'none'},
      {id:uid(), title:'Chemistry revision', date:t, start:'16:00', end:'17:00', color:'mint', repeat:'none'},
      {id:uid(), title:'Science test', date:dOff(3), start:'10:00', end:'11:00', color:'coral', repeat:'none'},
      {id:uid(), title:'Weekly revision', date:dOff(7), start:'18:00', end:'19:00', color:'blue', repeat:'weekly'}
    ],
    notes: [
      {id:uid(), title:'Photosynthesis — key ideas', folder:'Biology', tags:['exam','biology'], pinned:true, fav:true, updated:t, body:'Photosynthesis is how green plants make food using sunlight, water and carbon dioxide. Chlorophyll in leaves captures light. Oxygen is released as a by-product. Key equation: 6CO2 + 6H2O -> C6H12O6 + 6O2. Factors: light intensity, CO2, temperature and water.'},
      {id:uid(), title:'Linear equations — quick notes', folder:'Mathematics', tags:['maths'], pinned:false, fav:false, updated:t, body:'A linear equation in one variable has the form ax + b = 0. Solve by doing the same operation on both sides. Check your answer by substituting it back. Example: 2x + 6 = 14, so 2x = 8, x = 4.'},
      {id:uid(), title:'Essay plan — My Favourite Season', folder:'English', tags:['writing'], pinned:false, fav:true, updated:t, body:'Intro: what the season feels like. Body 1: weather and nature. Body 2: activities and food. Body 3: why it matters to me. Conclusion: one vivid memory.'}
    ],
    projects: [
      {id:'p1', title:'Science Fair Project', desc:'Build a working model that shows how a simple circuit works.', status:'active', due:dOff(14),
       milestones:[{title:'Choose topic',done:true},{title:'Gather materials',done:true},{title:'Build model',done:false},{title:'Prepare poster',done:false}],
       tasks:[{title:'Buy battery, wires and bulb',done:true},{title:'Test the circuit',done:false}], resources:['Textbook ch. Electricity','Library: simple circuits']},
      {id:'p2', title:'Coding Club App', desc:'A small quiz app for classmates, built in Python.', status:'active', due:dOff(21),
       milestones:[{title:'Plan screens',done:true},{title:'Build quiz logic',done:false},{title:'Test with friends',done:false}],
       tasks:[{title:'Write 10 quiz questions',done:false}], resources:['Python docs','Club notes']},
      {id:'p3', title:'Revision Guide', desc:'A shared revision guide for the class, one page per topic.', status:'active', due:dOff(10),
       milestones:[{title:'Outline topics',done:true},{title:'Write 5 pages',done:false}],
       tasks:[{title:'Draft Biology page',done:false}], resources:['Class notes']}
    ],
    goals: [
      {id:'g1', title:'Score 85%+ in the next term exams', deadline:dOff(45), progress:40, milestones:[{title:'Finish syllabus once',done:true},{title:'2 mock tests',done:false},{title:'Revise weak topics',done:false}], next:'Take one mock test this week'},
      {id:'g2', title:'Read 6 books this term', deadline:dOff(60), progress:33, milestones:[{title:'Finish book 1',done:true},{title:'Finish book 2',done:true},{title:'Finish book 3',done:false}], next:'Read 20 minutes daily'},
      {id:'g3', title:'Learn Python basics', deadline:dOff(30), progress:55, milestones:[{title:'Variables & loops',done:true},{title:'Build a quiz app',done:false}], next:'Finish the Functions chapter'}
    ],
    skills: [
      {id:'s1', name:'Python', level:'Beginner', minutes:180, logs:[{date:t, minutes:30, note:'Practised loops'}]},
      {id:'s2', name:'Public Speaking', level:'Beginner', minutes:60, logs:[{date:t, minutes:20, note:'Read aloud 10 min'}]},
      {id:'s3', name:'Drawing', level:'Beginner', minutes:90, logs:[]}
    ],
    focusSessions: [
      {date:t, minutes:25, subject:'phys', task:'Revise Motion'},
      {date:t, minutes:25, subject:'math', task:'Linear Equations'}
    ],
    activity: [
      {id:uid(), text:'Completed a 25-min focus session — Physics', date:t, kind:'focus'},
      {id:uid(), text:'Ticked off 2 Biology chapters', date:t, kind:'study'},
      {id:uid(), text:'Created note “Photosynthesis — key ideas”', date:t, kind:'note'}
    ],
    chats: [
      {id:uid(), title:'How do I revise for Science?', messages:[
        {role:'user', text:'How do I revise for Science?'},
        {role:'buddy', text:'Start with your weakest topic first, in 25-minute focus blocks. I can see you have a Science test in 3 days and 2 Physics chapters left. Try: 1) re-read your notes, 2) write 5 questions from memory, 3) check answers. Want me to make 5 practice questions from your Photosynthesis note?', sources:['Planner: Science test','My Study: Physics','Notes: Photosynthesis']}
      ]}
    ]
  };
}

function load(){
  try{ var raw=localStorage.getItem(KEY); if(raw){ var d=JSON.parse(raw); if(d && d.version===1) return d; } }catch(e){}
  var d=seedData(); try{ localStorage.setItem(KEY, JSON.stringify(d)); }catch(e){} return d;
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }
var state = load();
function logActivity(text, kind){ state.activity.unshift({id:uid(), text:text, date:todayStr(), kind:kind||'general'}); state.activity=state.activity.slice(0,50); save(); }
function subjectById(id){ return state.subjects.find(function(s){ return s.id===id; }); }
function subjectProgress(s){ if(!s.chapters.length) return 0; return Math.round(s.chapters.filter(function(c){return c.done;}).length / s.chapters.length * 100); }

/* ---------- Navigation ---------- */
var NAV = [
  {id:'home', label:'Home', icon:'🏠'}, {id:'study', label:'My Study', icon:'📚'},
  {id:'planner', label:'Planner', icon:'📅'}, {id:'notes', label:'Notes', icon:'📝'},
  {id:'focus', label:'Focus', icon:'⏱️'}, {id:'buddy', label:'Buddy AI', icon:'🤖'},
  {id:'projects', label:'Projects', icon:'🧩'}, {id:'goals', label:'Goals', icon:'🎯'},
  {id:'skills', label:'Skills', icon:'🌱'}, {id:'analytics', label:'Analytics', icon:'📊'},
  {id:'future', label:'Future Path', icon:'🗺️'}, {id:'settings', label:'Settings', icon:'⚙️'}
];
var route = 'home';
var plannerView = 'week', plannerCursor = new Date();
var selectedSubject = null, selectedNote = null, selectedProject = null, selectedChat = 0;
var focus = { total: 25*60, left: 25*60, running:false, mode:'focus', subject:'phys', task:'', timer:null };

function applyTheme(){ document.documentElement.setAttribute('data-theme', state.prefs.theme||'light'); var b=$('#themeBtn'); if(b) b.textContent = (state.prefs.theme==='dark') ? '☀️' : '🌙'; }
function go(r){ route=r; render(); window.scrollTo({top:0, behavior:'smooth'}); }
function renderNav(){
  $('#sideNav').innerHTML = NAV.map(function(n){
    return '<button class="nav-btn'+(route===n.id?' active':'')+'" data-nav="'+n.id+'"><span class="ic">'+n.icon+'</span>'+n.label+'<span class="dot"></span></button>';
  }).join('');
  var mob = [
    {id:'home', label:'Home', icon:'🏠'}, {id:'study', label:'Study', icon:'📚'},
    {id:'focus', label:'Focus', icon:'⏱️', centre:true},
    {id:'planner', label:'Planner', icon:'📅'}, {id:'settings', label:'Settings', icon:'⚙️'}
  ];
  $('#mobileNav').innerHTML = mob.map(function(n){
    if(n.centre) return '<button class="centre" data-nav="focus" aria-label="Focus">▶</button>';
    return '<button class="'+(route===n.id?'active':'')+'" data-nav="'+n.id+'"><span class="ic">'+n.icon+'</span>'+n.label+'</button>';
  }).join('');
}
function render(){
  renderNav(); applyTheme();
  var titles={home:'Home',study:'My Study',planner:'Planner',notes:'Notes',focus:'Focus',buddy:'Buddy AI',projects:'Projects',goals:'Goals',skills:'Skills',analytics:'Analytics',future:'Future Path',settings:'Settings'};
  $('#pageTitle').textContent = titles[route]||'StudentOS';
  var c=$('#content'); c.classList.remove('fade-in'); void c.offsetWidth; c.classList.add('fade-in');
  var fn = SCREENS[route] || SCREENS.home;
  c.innerHTML = fn();
  if(SCREENS[route+'_bind']) SCREENS[route+'_bind']();
}

/* ---------- Shared bits ---------- */
function greeting(){
  var h=new Date().getHours();
  return h<12?'Good morning':h<17?'Good afternoon':'Good evening';
}
function taskRow(t){
  var s=subjectById(t.subject);
  return '<div class="row-item"><button class="check'+(t.done?' done':'')+'" data-toggle-task="'+t.id+'" aria-label="Toggle task">'+(t.done?'✓':'')+'</button>'
    +'<div style="flex:1;min-width:0"><div style="font-weight:700;'+(t.done?'text-decoration:line-through;opacity:.6':'')+'">'+esc(t.title)+'</div>'
    +'<div class="small muted">'+esc(s?s.name:'General')+' · '+fmtDate(t.date)+' · '+esc(t.priority)+'</div></div>'
    +'<button class="btn sm ghost" data-del-task="'+t.id+'">✕</button></div>';
}
function addTaskForm(){
  return '<form data-form="task" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">'
    +'<input name="title" type="text" placeholder="Add a task…" required style="flex:1;min-width:160px">'
    +'<select name="subject" style="width:150px">'+state.subjects.map(function(s){return '<option value="'+s.id+'">'+esc(s.name)+'</option>';}).join('')+'</select>'
    +'<input name="date" type="date" value="'+todayStr()+'" style="width:150px"><button class="btn primary">Add</button></form>';
}

var SCREENS = {};

/* ---------- HOME ---------- */
SCREENS.home = function(){
  var t=todayStr();
  var todaysTasks=state.tasks.filter(function(x){return x.date===t;});
  var doneToday=todaysTasks.filter(function(x){return x.done;}).length;
  var todaysEvents=state.events.filter(function(x){return x.date===t;}).sort(function(a,b){return a.start.localeCompare(b.start);});
  var focusMin=state.focusSessions.filter(function(x){return x.date===t;}).reduce(function(a,x){return a+x.minutes;},0);
  var chaptersDone=state.subjects.reduce(function(a,s){return a+s.chapters.filter(function(c){return c.done;}).length;},0);
  var chaptersTotal=state.subjects.reduce(function(a,s){return a+s.chapters.length;},0);
  var priority=state.tasks.find(function(x){return !x.done;})||null;
  var overdue=state.tasks.filter(function(x){return !x.done && x.date<t;}).length;
  return '<p class="muted small">'+new Date().toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' · <span class="demo-badge">SAMPLE DATA</span></p>'
  +'<div class="card hero"><h2>'+greeting()+'.<br>Ready to make today count?</h2><p>Small steps, every day. Pick one thing and finish it well.</p>'
  +'<div class="grid grid3" style="margin-top:18px">'
  +'<div><div class="big-num">'+focusMin+' min</div><div class="stat-label">focused today</div></div>'
  +'<div><div class="big-num">'+chaptersDone+'/'+chaptersTotal+'</div><div class="stat-label">chapters done</div></div>'
  +'<div><div class="big-num">'+doneToday+'/'+todaysTasks.length+'</div><div class="stat-label">tasks done today</div></div>'
  +'</div></div>'
  +'<div class="grid grid2" style="margin-top:16px">'
  +'<div class="card"><h3>🎯 One clear priority</h3>'
  +(priority?'<p style="font-weight:800;font-size:18px;margin:6px 0">'+esc(priority.title)+'</p><p class="muted small">'+esc((subjectById(priority.subject)||{}).name||'')+' · due '+fmtDate(priority.date)+'</p><button class="btn primary" data-toggle-task="'+priority.id+'">'+(priority.done?'Done ✓':'Mark done')+'</button>'
    :'<p class="muted">All clear — add your next task below.</p>')
  +(overdue?'<p class="small" style="color:#c0392b;margin-top:10px">⚠ '+overdue+' overdue task(s) — check your Planner.</p>':'')
  +'</div>'
  +'<div class="card"><h3>📅 Today’s agenda</h3>'
  +(todaysEvents.length?todaysEvents.map(function(e){return '<div class="bar-row"><span><span class="chip '+e.color+'">'+esc(e.start)+'–'+esc(e.end)+'</span> '+esc(e.title)+'</span></div>';}).join(''):'<p class="muted small">No events today. Add one from the Planner.</p>')
  +'<div class="pill-row" style="margin-top:10px"><button class="btn sm" data-nav="planner">Open Planner</button><button class="btn sm primary" data-nav="focus">Start Focus ▶</button></div></div>'
  +'</div>'
  +'<div class="grid grid2" style="margin-top:16px"><div class="card"><h3>✅ Today’s tasks</h3><div class="list">'
  +(todaysTasks.length?todaysTasks.map(taskRow).join(''):'<p class="muted small">Nothing scheduled today.</p>')+'</div>'+addTaskForm()+'</div>'
  +'<div class="card"><h3>📚 Subject progress</h3>'+state.subjects.map(function(s){
    var p=subjectProgress(s);
    return '<div class="bar-row"><span>'+s.icon+' '+esc(s.name)+'</span><b>'+p+'%</b></div><div class="progress"><i style="width:'+p+'%"></i></div>';
  }).join('')+'<button class="btn sm" data-nav="study" style="margin-top:12px">Open My Study →</button></div></div>'
  +'<div class="card" style="margin-top:16px"><h3>🕒 Recent activity</h3><div class="list">'
  +state.activity.slice(0,6).map(function(a){return '<div class="row-item"><span>'+(a.kind==='focus'?'⏱️':a.kind==='study'?'📚':a.kind==='note'?'📝':'•')+'</span><div style="flex:1">'+esc(a.text)+'<div class="small muted">'+fmtDate(a.date)+'</div></div></div>';}).join('')
  +'</div></div>';
};

/* ---------- MY STUDY ---------- */
SCREENS.study = function(){
  if(selectedSubject){
    var s=subjectById(selectedSubject); if(!s){ selectedSubject=null; return SCREENS.study(); }
    var p=subjectProgress(s);
    return '<button class="btn sm ghost" data-action="back-subjects">← All subjects</button>'
    +'<div class="card" style="margin-top:12px"><h2 class="page">'+s.icon+' '+esc(s.name)+'</h2><p class="muted">'+s.chapters.filter(function(c){return c.done;}).length+' of '+s.chapters.length+' chapters done · '+p+'%</p><div class="progress"><i style="width:'+p+'%"></i></div></div>'
    +'<div class="card" style="margin-top:16px"><h3>Chapters — tick when done</h3><div class="list">'
    +s.chapters.map(function(c){return '<div class="row-item"><button class="check'+(c.done?' done':'')+'" data-toggle-chapter="'+s.id+':'+c.id+'">'+(c.done?'✓':'')+'</button><div style="flex:1;font-weight:600;'+(c.done?'text-decoration:line-through;opacity:.6':'')+'">'+esc(c.title)+'</div><span class="chip '+(c.done?'mint':'')+'">'+(c.done?'Done':'To do')+'</span></div>';}).join('')
    +'</div></div>'
    +'<div class="grid grid2" style="margin-top:16px"><div class="card"><h3>📝 Notes in '+esc(s.name)+'</h3>'
    +state.notes.filter(function(n){return n.folder===s.name;}).map(function(n){return '<div class="bar-row"><span>'+esc(n.title)+'</span><button class="btn sm" data-open-note="'+n.id+'">Open</button></div>';}).join('')
    +'<button class="btn sm" data-action="new-note">+ New note</button></div>'
    +'<div class="card"><h3>✅ Tasks</h3>'+state.tasks.filter(function(t){return t.subject===s.id;}).map(taskRow).join('')+'</div></div>';
  }
  return '<h2 class="page">My Study</h2><p class="muted">Six subjects, sample chapters. Tick chapters as you finish them — progress updates everywhere.</p>'
  +'<div class="grid grid3">'+state.subjects.map(function(s){
    var p=subjectProgress(s);
    return '<div class="card" data-open-subject="'+s.id+'" style="cursor:pointer"><span class="deco d1"></span><span class="deco d2"></span><div class="icon-tile '+s.color+'">'+s.icon+'</div><h3 style="margin-top:10px">'+esc(s.name)+'</h3>'
    +'<div class="bar-row"><span>'+s.chapters.filter(function(c){return c.done;}).length+'/'+s.chapters.length+' chapters</span><b>'+p+'%</b></div><div class="progress"><i style="width:'+p+'%"></i></div>'
    +'<p class="small muted" style="margin-top:10px">Next: '+esc((s.chapters.find(function(c){return !c.done;})||{title:'All done 🎉'}).title)+'</p></div>';
  }).join('')+'</div>';
};

/* ---------- PLANNER ---------- */
function plannerEventsOn(dateStr){
  return state.events.filter(function(e){
    if(e.date===dateStr) return true;
    if(e.repeat==='weekly'){
      var start=new Date(e.date+'T12:00:00'), cur=new Date(dateStr+'T12:00:00');
      return cur>=start && cur.getDay()===start.getDay();
    }
    return false;
  }).sort(function(a,b){return a.start.localeCompare(b.start);});
}
SCREENS.planner = function(){
  var cur=plannerCursor;
  var monthName=cur.toLocaleDateString(undefined,{month:'long',year:'numeric'});
  var viewBtns=['day','week','month','agenda'].map(function(v){return '<button class="pill'+(plannerView===v?' active':'')+'" data-planner-view="'+v+'">'+v[0].toUpperCase()+v.slice(1)+'</button>';}).join('');
  var head='<div class="cal-head"><button class="btn sm" data-planner-nav="-1">← Prev</button><button class="btn sm" data-planner-nav="0">Today</button><button class="btn sm" data-planner-nav="1">Next →</button><b style="margin-left:8px">'+monthName+'</b><span style="flex:1"></span>'+viewBtns+'<button class="btn primary sm" data-action="new-event">+ Event</button></div>';
  var body='';
  if(plannerView==='month'){
    var y=cur.getFullYear(), m=cur.getMonth();
    var first=new Date(y,m,1); var startDay=first.getDay(); var days=new Date(y,m+1,0).getDate();
    var cells=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(function(d){return '<b class="small muted" style="text-align:center">'+d+'</b>';}).join('');
    for(var i=0;i<startDay;i++) cells+='<div></div>';
    for(var d=1;d<=days;d++){
      var ds=y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
      var evs=plannerEventsOn(ds);
      cells+='<div class="month-cell'+(ds===todayStr()?' today':'')+'"><b>'+d+'</b><div>'+evs.slice(0,3).map(function(e){return '<span class="mdot" style="background:var(--'+(e.color==='lav'?'lav':e.color==='blue'?'blue':e.color==='mint'?'mint':e.color==='coral'?'coral':'yellow')+')"></span>';}).join('')+'</div><div class="small">'+evs.slice(0,2).map(function(e){return esc(e.title);}).join('<br>')+'</div></div>';
    }
    body='<div class="month-grid">'+cells+'</div>';
  } else if(plannerView==='agenda'){
    var list=[]; for(var k=0;k<14;k++){ var dd=new Date(); dd.setDate(dd.getDate()+k); var ds2=todayStr(dd); plannerEventsOn(ds2).forEach(function(e){ list.push({date:ds2, e:e}); }); }
    body='<div class="list">'+(list.length?list.map(function(x){return '<div class="row-item"><span class="chip '+x.e.color+'">'+fmtDate(x.date)+'</span><div style="flex:1"><b>'+esc(x.e.title)+'</b><div class="small muted">'+esc(x.e.start)+'–'+esc(x.e.end)+' · repeats: '+esc(x.e.repeat)+'</div></div><button class="btn sm" data-edit-event="'+x.e.id+'">Edit</button><button class="btn sm ghost" data-del-event="'+x.e.id+'">✕</button></div>';}).join(''):'<div class="empty">No events in the next 14 days.</div>')+'</div>';
  } else {
    // day / week
    var daysArr=[];
    if(plannerView==='day'){ daysArr=[new Date(cur)]; }
    else { var start=new Date(cur); start.setDate(start.getDate()-start.getDay()); for(var j=0;j<7;j++){ var dd2=new Date(start); dd2.setDate(start.getDate()+j); daysArr.push(dd2); } }
    var nowLine = todayStr()===''; // placeholder
    body='<div class="week-grid"><div class="time-col">'+[6,8,10,12,14,16,18,20].map(function(h){return h+':00';}).join('<br>')+'</div>'
    + daysArr.map(function(d){
      var ds=todayStr(d); var evs=plannerEventsOn(ds); var isToday=ds===todayStr();
      var nowHtml='';
      if(isToday){ var h=new Date().getHours(); nowHtml='<div style="border-top:2px dashed var(--coral);font-size:11px;color:#c0392b;font-weight:800">● NOW '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+'</div>'; }
      return '<div class="day-col'+(isToday?' today':'')+'"><b>'+d.toLocaleDateString(undefined,{weekday:'short'})+' '+d.getDate()+'</b> '+(isToday?'<span class="chip coral">Today</span>':'')+nowHtml
      +(evs.length?evs.map(function(e){return '<div class="evt '+e.color+'" data-edit-event="'+e.id+'">'+esc(e.start)+' '+esc(e.title)+'</div>';}).join(''):'<p class="small muted">No events</p>')+'</div>';
    }).join('')+'</div>';
  }
  var upcoming=state.tasks.filter(function(t){return !t.done;}).slice(0,4);
  return '<h2 class="page">Planner</h2><p class="muted">Plan your week. Events save automatically and repeat weekly if you choose.</p>'+head+body
  +'<div class="grid grid2" style="margin-top:16px"><div class="card"><h3>📌 Upcoming tasks</h3><div class="list">'+(upcoming.length?upcoming.map(taskRow).join(''):'<p class="muted small">All tasks done 🎉</p>')+'</div></div>'
  +'<div class="card"><h3>💡 Suggested study blocks</h3><p class="small">Try 25-minute focus blocks with 5-minute breaks. Mornings are best for hard topics, evenings for revision.</p><button class="btn primary" data-nav="focus">Start a focus block ▶</button></div></div>';
};

/* ---------- NOTES ---------- */
SCREENS.notes = function(){
  var q=(window._noteQ||'').toLowerCase();
  var list=state.notes.filter(function(n){ return !q || (n.title+' '+n.body+' '+n.folder+' '+n.tags.join(' ')).toLowerCase().includes(q); });
  list.sort(function(a,b){ return (b.pinned-a.pinned)||(b.fav-a.fav)||b.updated.localeCompare(a.updated); });
  var folders=['All'].concat(Array.from(new Set(state.notes.map(function(n){return n.folder;}))));
  var editor='';
  if(selectedNote){
    var n=state.notes.find(function(x){return x.id===selectedNote;});
    if(n){
      editor='<div class="card" style="margin-top:16px"><h3>✎ Edit note — autosaves</h3>'
      +'<label>Title</label><input type="text" id="noteTitle" value="'+esc(n.title)+'">'
      +'<label>Folder</label><input type="text" id="noteFolder" value="'+esc(n.folder)+'">'
      +'<label>Tags (comma separated)</label><input type="text" id="noteTags" value="'+esc(n.tags.join(', '))+'">'
      +'<label>Body</label><textarea id="noteBody">'+esc(n.body)+'</textarea>'
      +'<p class="small muted" id="noteSaved">Saved ✓</p>'
      +'<div class="pill-row"><button class="btn sm" data-ai-note="summarise">Summarise</button><button class="btn sm" data-ai-note="ideas">Key ideas</button><button class="btn sm" data-ai-note="flashcards">Flashcards</button><button class="btn sm" data-ai-note="questions">Questions</button><button class="btn sm coral" data-del-note="'+n.id+'">Delete note</button></div>'
      +'<div id="aiOut" style="margin-top:12px"></div></div>';
    }
  }
  return '<h2 class="page">Notes</h2><p class="muted">Your knowledge library. Search, pin, favourite — and use the local AI tools on any note without changing the original.</p>'
  +'<div class="pill-row"><button class="btn primary" data-action="new-note">+ New note</button>'+folders.map(function(f){return '<button class="pill" data-note-folder="'+f+'">'+esc(f)+'</button>';}).join('')+'</div>'
  +'<div style="margin-top:12px"><input type="text" id="noteSearch" placeholder="Search notes…" value="'+esc(window._noteQ||'')+'"></div>'
  +'<div class="grid grid3" style="margin-top:16px">'+(list.length?list.map(function(n){
    return '<div class="card" data-open-note="'+n.id+'" style="cursor:pointer"><div style="display:flex;gap:6px">'+(n.pinned?'<span class="chip yellow">📌 Pinned</span>':'')+(n.fav?'<span class="chip coral">♥ Favourite</span>':'')+'<span class="tag">'+esc(n.folder)+'</span></div><h3 style="margin-top:10px">'+esc(n.title)+'</h3><p class="small muted">'+esc(n.body.slice(0,110))+'…</p><p class="small muted">'+n.tags.map(function(t){return '#'+esc(t);}).join(' ')+' · '+fmtDate(n.updated)+'</p></div>';
  }).join(''):'<div class="empty">No notes match. Try another search.</div>')+'</div>'+editor;
};
SCREENS.notes_bind = function(){
  var s=$('#noteSearch'); if(s) s.addEventListener('input', function(){ window._noteQ=s.value; var pos=s.selectionStart; render(); var s2=$('#noteSearch'); if(s2){ s2.focus(); s2.setSelectionRange(pos,pos); } });
  ['noteTitle','noteFolder','noteTags','noteBody'].forEach(function(id){
    var el=document.getElementById(id); if(!el) return;
    el.addEventListener('input', function(){
      var n=state.notes.find(function(x){return x.id===selectedNote;}); if(!n) return;
      n.title=$('#noteTitle').value; n.folder=$('#noteFolder').value;
      n.tags=$('#noteTags').value.split(',').map(function(t){return t.trim();}).filter(Boolean);
      n.body=$('#noteBody').value; n.updated=todayStr(); save();
      var sv=$('#noteSaved'); if(sv) sv.textContent='Saving…'; setTimeout(function(){ if(sv) sv.textContent='Saved ✓ '+new Date().toLocaleTimeString(); },400);
    });
  });
};

/* ---------- FOCUS ---------- */
function focusRing(pct){
  var r=100, c=2*Math.PI*r;
  return '<svg width="240" height="240" viewBox="0 0 230 230"><circle cx="115" cy="115" r="100" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="12"/>'
  +'<circle id="focusRingArc" cx="115" cy="115" r="100" fill="none" stroke="url(#fg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+(c*(1-pct))+'" style="transition:stroke-dashoffset 1s linear"/>'
  +'<defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5eead4"/><stop offset="55%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#a78bfa"/></linearGradient></defs></svg>';
}
function fmtClock(sec){ return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0'); }
SCREENS.focus = function(){
  var pct = focus.total? 1 - focus.left/focus.total : 0;
  var pills=[5,10,20,25,50].map(function(m){return '<button class="pill'+(focus.total===m*60?' active':'')+'" data-focus-min="'+m+'" style="background:#2a2e2a;color:#e8f5e9;border-color:#3a3e3a">'+m+' min</button>';}).join('');
  return '<h2 class="page">Focus</h2><p class="muted">One timer, one task. Finish the block, take a break, log it.</p>'
  +'<div class="dark-card timer-wrap"><div class="pill-row" style="justify-content:center">'+pills+'</div>'
  +'<div class="timer-ring">'+focusRing(pct)+'<div class="timer-num" id="focusClock">'+fmtClock(focus.left)+'</div></div>'
  +'<p style="opacity:.85">'+(focus.mode==='break'?'☕ Break time':'🎯 '+(focus.task||'Pick a task below'))+'</p>'
  +'<div class="pill-row" style="justify-content:center">'
  +'<button class="btn primary" data-focus-toggle>'+(focus.running?'⏸ Pause':'▶ Start')+'</button>'
  +'<button class="btn" data-focus-break style="background:#2a2e2a;color:#fff;border-color:#3a3e3a">Break 5 min</button>'
  +'<button class="btn" data-focus-reset style="background:#2a2e2a;color:#fff;border-color:#3a3e3a">Reset</button>'
  +'<button class="btn mint" data-focus-end>End &amp; log</button></div></div>'
  +'<div class="card" style="margin-top:16px"><h3>What are you focusing on?</h3>'
  +'<label>Task</label><input type="text" id="focusTask" placeholder="e.g. Revise Motion notes" value="'+esc(focus.task)+'">'
  +'<label>Subject</label><select id="focusSubject">'+state.subjects.map(function(s){return '<option value="'+s.id+'"'+(focus.subject===s.id?' selected':'')+'>'+esc(s.name)+'</option>';}).join('')+'</select></div>'
  +'<div class="card" style="margin-top:16px"><h3>Recent focus sessions</h3><div class="list">'
  +(state.focusSessions.slice(-6).reverse().map(function(f){return '<div class="row-item"><span>⏱️</span><div style="flex:1"><b>'+f.minutes+' min</b> — '+esc(f.task||'Focus')+'<div class="small muted">'+esc((subjectById(f.subject)||{}).name||'')+' · '+fmtDate(f.date)+'</div></div></div>';}).join('')||'<p class="muted small">No sessions yet.</p>')
  +'</div></div>';
};
SCREENS.focus_bind = function(){
  var t=$('#focusTask'); if(t) t.addEventListener('input', function(){ focus.task=t.value; });
  var s=$('#focusSubject'); if(s) s.addEventListener('change', function(){ focus.subject=s.value; });
};
function focusTick(){
  if(!focus.running) return;
  focus.left--;
  var clock=$('#focusClock'); if(clock) clock.textContent=fmtClock(Math.max(0,focus.left));
  // Glide the progress ring live, without a full re-render (keeps input focus).
  var arc=$('#focusRingArc');
  if(arc){ var cc=2*Math.PI*100; arc.style.strokeDashoffset=String(cc*(focus.left/Math.max(1,focus.total))); }
  if(focus.left<=0){
    focus.running=false; clearInterval(focus.timer);
    var mins=Math.round(focus.total/60);
    if(focus.mode==='focus'){ state.focusSessions.push({date:todayStr(), minutes:mins, subject:focus.subject, task:focus.task||'Focus session'}); logActivity('Completed a '+mins+'-min focus session', 'focus'); save(); toast('🎉 Focus block done — '+mins+' min logged'); }
    else toast('Break over — ready to focus again?');
    focus.mode='focus'; focus.left=focus.total; render();
  } else if(route==='focus'){
    // update ring smoothly by re-rendering only the ring number is enough; full re-render each minute would reset input focus, so update clock only
  }
}

/* ---------- BUDDY AI (local, rule-based) ---------- */
function buddyReply(q){
  var lower=q.toLowerCase();
  var sources=[];
  var openTasks=state.tasks.filter(function(t){return !t.done;});
  var nextTest=state.events.find(function(e){return /test|exam/i.test(e.title);});
  if(/question|quiz|practice|test me/.test(lower)){
    var n=state.notes[0];
    sources.push('Notes: '+(n?n.title:'—'));
    if(n){
      var sents=n.body.split('.').filter(function(s){return s.trim().length>20;}).slice(0,3);
      return { text:'Here are 3 practice questions from your note “'+n.title+'”:\n1. '+ (sents[0]? 'Explain in your own words: '+sents[0].trim()+'.' : 'What is the main idea?') +'\n2. What are the key factors or steps involved?\n3. Give one real-life example.\n\nTry answering aloud first, then check your note.', sources:sources };
    }
    return { text:'Pick a note first, then ask me to quiz you on it — I will make questions from your own notes.', sources:['Notes'] };
  }
  if(/plan|schedule|today|what should i|revise/.test(lower)){
    sources.push('Planner','Tasks');
    var t=todayStr();
    var todays=state.tasks.filter(function(x){return x.date===t && !x.done;});
    return { text:'Here is a simple plan for today:\n• Do your one priority first: '+(todays[0]?todays[0].title:'add a task and start there')+'\n• Then 2 focus blocks of 25 minutes with a 5-minute break\n• End with 10 minutes of revision — re-read, don’t just re-highlight.\nYou have '+openTasks.length+' open task(s).'+(nextTest?' Your “'+nextTest.title+'” is on '+fmtDate(nextTest.date)+'.':''), sources:sources };
  }
  if(/goal/.test(lower)){
    sources.push('Goals');
    return { text:'Your goals right now:\n'+state.goals.map(function(g){return '• '+g.title+' — '+g.progress+'% · next: '+g.next;}).join('\n')+'\n\nPick the smallest next step and do it today. Small wins keep momentum.', sources:sources };
  }
  if(/summar|explain/.test(lower)){
    var n2=state.notes.find(function(x){return lower.includes(x.title.toLowerCase().split(' ')[0]);})||state.notes[0];
    if(n2){ sources.push('Notes: '+n2.title); return { text:'From your note “'+n2.title+'”:\n'+n2.body.slice(0,280)+'\n\nIn short: read it once, close the note, and explain it back in 3 sentences. That is the fastest way to know if you really understood it.', sources:sources }; }
  }
  sources.push('Tasks','Notes','Goals');
  return { text:'I can help with: study plans, practice questions from your notes, summaries, and your goals. Try asking:\n• “Make a plan for today”\n• “Quiz me on my first note”\n• “How are my goals?”\n\nI only use your own data in this app — nothing leaves your device.', sources:sources };
}
SCREENS.buddy = function(){
  var chat=state.chats[selectedChat]||state.chats[0];
  return '<h2 class="page">Buddy AI</h2><p class="muted">A local study helper. It answers only from your own tasks, notes, planner and goals — and shows its sources. No account, no internet needed.</p>'
  +'<div class="grid buddy-grid" id="buddyGrid"><div class="card"><h3>Chats</h3>'
  +state.chats.map(function(c,i){return '<button class="nav-btn'+(i===selectedChat?' active':'')+'" data-chat="'+i+'">💬 '+esc(c.title)+'</button>';}).join('')
  +'<button class="btn sm" data-new-chat style="margin-top:10px">+ New chat</button></div>'
  +'<div class="card"><div class="list" id="chatLog">'
  +chat.messages.map(function(m){
    if(m.role==='user') return '<div class="row-item" style="background:rgba(169,153,220,.18)"><b>You:</b><span>'+esc(m.text)+'</span></div>';
    return '<div class="row-item"><span>🤖</span><div style="flex:1;white-space:pre-wrap">'+esc(m.text)+(m.sources?'<div class="small muted" style="margin-top:6px">Sources: '+m.sources.map(esc).join(' · ')+'</div>':'')+'</div></div>';
  }).join('')+'</div>'
  +'<form data-form="buddy" style="display:flex;gap:8px;margin-top:12px"><input name="q" type="text" placeholder="Ask Buddy… e.g. Make a plan for today" required><button class="btn primary">Ask</button></form>'
  +'<div class="pill-row" style="margin-top:10px"><button class="btn sm" data-buddy-quick="Make a plan for today">Plan for today</button><button class="btn sm" data-buddy-quick="Quiz me on my first note">Quiz me</button><button class="btn sm" data-buddy-quick="How are my goals?">My goals</button></div>'
  +'</div></div>';
};

/* ---------- PROJECTS ---------- */
SCREENS.projects = function(){
  if(selectedProject){
    var p=state.projects.find(function(x){return x.id===selectedProject;}); if(!p){ selectedProject=null; return SCREENS.projects(); }
    var done=p.milestones.filter(function(m){return m.done;}).length;
    return '<button class="btn sm ghost" data-action="back-projects">← All projects</button>'
    +'<div class="card" style="margin-top:12px"><h2 class="page">'+esc(p.title)+'</h2><p class="muted">'+esc(p.desc)+' · Due '+fmtDate(p.due)+' · '+esc(p.status)+'</p><div class="progress"><i style="width:'+Math.round(done/Math.max(1,p.milestones.length)*100)+'%"></i></div><p class="small">'+done+'/'+p.milestones.length+' milestones</p></div>'
    +'<div class="grid grid2" style="margin-top:16px"><div class="card"><h3>Milestones timeline</h3><div class="list">'
    +p.milestones.map(function(m,i){return '<div class="row-item"><button class="check'+(m.done?' done':'')+'" data-toggle-milestone="'+p.id+':'+i+'">'+(m.done?'✓':'')+'</button><div style="flex:1;font-weight:600;'+(m.done?'text-decoration:line-through;opacity:.6':'')+'">'+esc(m.title)+'</div><span class="chip">'+(i+1)+'</span></div>';}).join('')+'</div></div>'
    +'<div class="card"><h3>Tasks</h3><div class="list">'+p.tasks.map(function(t,i){return '<div class="row-item"><button class="check'+(t.done?' done':'')+'" data-toggle-ptask="'+p.id+':'+i+'">'+(t.done?'✓':'')+'</button><div style="flex:1">'+esc(t.title)+'</div></div>';}).join('')+'</div>'
    +'<form data-form="ptask" data-project="'+p.id+'" style="display:flex;gap:8px;margin-top:10px"><input name="title" type="text" placeholder="Add a project task…" required><button class="btn sm primary">Add</button></form>'
    +'<h3 style="margin-top:16px">Resources</h3>'+p.resources.map(function(r){return '<div class="small">• '+esc(r)+'</div>';}).join('')+'</div></div>';
  }
  return '<h2 class="page">Projects</h2><p class="muted">Sample projects — edit them, or start your own.</p>'
  +'<button class="btn primary" data-action="new-project">+ New project</button>'
  +'<div class="grid grid3" style="margin-top:16px">'+state.projects.map(function(p){
    var done=p.milestones.filter(function(m){return m.done;}).length; var pct=Math.round(done/Math.max(1,p.milestones.length)*100);
    return '<div class="card" data-open-project="'+p.id+'" style="cursor:pointer"><span class="deco d1"></span><div class="icon-tile lav">🧩</div><h3 style="margin-top:10px">'+esc(p.title)+'</h3><p class="small muted">'+esc(p.desc)+'</p><div class="bar-row"><span>Due '+fmtDate(p.due)+'</span><b>'+pct+'%</b></div><div class="progress"><i style="width:'+pct+'%"></i></div><p class="small muted" style="margin-top:8px">'+done+'/'+p.milestones.length+' milestones · '+p.tasks.filter(function(t){return !t.done;}).length+' open tasks</p></div>';
  }).join('')+'</div>';
};

/* ---------- GOALS ---------- */
SCREENS.goals = function(){
  return '<h2 class="page">Goals</h2><p class="muted">Big goals, broken into small milestones. Progress is yours to update honestly.</p>'
  +'<button class="btn primary" data-action="new-goal">+ New goal</button>'
  +'<div class="grid grid2" style="margin-top:16px">'+state.goals.map(function(g,i){
    return '<div class="card"><h3>🎯 '+esc(g.title)+'</h3><p class="small muted">Deadline '+fmtDate(g.deadline)+' · Next: '+esc(g.next)+'</p>'
    +'<div class="bar-row"><span>Progress</span><b>'+g.progress+'%</b></div><div class="progress"><i style="width:'+g.progress+'%"></i></div>'
    +'<input type="range" min="0" max="100" value="'+g.progress+'" data-goal-progress="'+i+'" style="width:100%;margin-top:10px" aria-label="Goal progress">'
    +'<div class="list" style="margin-top:10px">'+g.milestones.map(function(m,j){return '<div class="row-item"><button class="check'+(m.done?' done':'')+'" data-toggle-gmilestone="'+i+':'+j+'">'+(m.done?'✓':'')+'</button><div style="flex:1">'+esc(m.title)+'</div></div>';}).join('')+'</div></div>';
  }).join('')+'</div>';
};

/* ---------- SKILLS ---------- */
SCREENS.skills = function(){
  return '<h2 class="page">Skills</h2><p class="muted">Progress comes only from practice you log — no made-up percentages.</p>'
  +'<div class="grid grid3">'+state.skills.map(function(s,i){
    return '<div class="card"><h3>🌱 '+esc(s.name)+'</h3><p><span class="chip blue">'+esc(s.level)+'</span> <span class="chip mint">'+s.minutes+' min practised</span></p>'
    +'<p class="small muted">'+s.logs.length+' practice log(s)</p>'
    +s.logs.slice(-3).map(function(l){return '<div class="small">• '+fmtDate(l.date)+' — '+l.minutes+' min — '+esc(l.note||'')+'</div>';}).join('')
    +'<form data-form="skill-log" data-skill="'+i+'" style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><input name="minutes" type="number" min="1" max="600" placeholder="Minutes" required style="width:100px"><input name="note" type="text" placeholder="What did you practise?" style="flex:1;min-width:120px"><button class="btn sm primary">Log practice</button></form></div>';
  }).join('')+'</div>'
  +'<div class="card" style="margin-top:16px"><h3>+ Add a skill</h3><form data-form="skill" style="display:flex;gap:8px;flex-wrap:wrap"><input name="name" type="text" placeholder="Skill name, e.g. Guitar" required style="flex:1;min-width:160px"><button class="btn primary">Add skill</button></form></div>';
};

/* ---------- ANALYTICS ---------- */
SCREENS.analytics = function(){
  var bySubject={}; state.focusSessions.forEach(function(f){ bySubject[f.subject]=(bySubject[f.subject]||0)+f.minutes; });
  var totalMin=state.focusSessions.reduce(function(a,f){return a+f.minutes;},0);
  var totalTasks=state.tasks.length, doneTasks=state.tasks.filter(function(t){return t.done;}).length;
  var maxMin=Math.max.apply(null, [1].concat(Object.keys(bySubject).map(function(k){return bySubject[k];})));
  var last7=[]; for(var i=6;i>=0;i--){ var d=new Date(); d.setDate(d.getDate()-i); var ds=todayStr(d); last7.push({date:ds, label:d.toLocaleDateString(undefined,{weekday:'short'}), min: state.focusSessions.filter(function(f){return f.date===ds;}).reduce(function(a,f){return a+f.minutes;},0)}); }
  var max7=Math.max.apply(null,[1].concat(last7.map(function(x){return x.min;})));
  return '<h2 class="page">Analytics</h2><p class="muted">Computed only from your real records in this app. No invented data.</p>'
  +'<div class="grid grid4"><div class="card stat-card"><span class="deco d1"></span><div class="stat-num">'+totalMin+'</div><div class="muted small">focus minutes logged</div></div>'
  +'<div class="card stat-card"><span class="deco d2"></span><div class="stat-num">'+doneTasks+'/'+totalTasks+'</div><div class="muted small">tasks completed</div></div>'
  +'<div class="card stat-card"><div class="stat-num">'+state.focusSessions.length+'</div><div class="muted small">focus sessions</div></div>'
  +'<div class="card stat-card"><div class="stat-num">'+state.notes.length+'</div><div class="muted small">notes saved</div></div></div>'
  +'<div class="grid grid2" style="margin-top:16px"><div class="card"><h3>Focus minutes — last 7 days</h3>'
  +last7.map(function(x){return '<div class="bar-row"><span>'+x.label+' · '+fmtDate(x.date)+'</span><b>'+x.min+' min</b></div><div class="progress"><i style="width:'+Math.round(x.min/max7*100)+'%"></i></div>';}).join('')+'</div>'
  +'<div class="card"><h3>Focus by subject</h3>'
  +(Object.keys(bySubject).length?Object.keys(bySubject).map(function(k){ var s=subjectById(k); return '<div class="bar-row"><span>'+esc(s?s.name:k)+'</span><b>'+bySubject[k]+' min</b></div><div class="progress"><i style="width:'+Math.round(bySubject[k]/maxMin*100)+'%"></i></div>';}).join(''):'<p class="muted small">No focus sessions yet — start one from Focus.</p>')
  +'</div></div>'
  +'<div class="card" style="margin-top:16px"><h3>Subject progress</h3>'+state.subjects.map(function(s){var p=subjectProgress(s);return '<div class="bar-row"><span>'+esc(s.name)+'</span><b>'+p+'%</b></div><div class="progress"><i style="width:'+p+'%"></i></div>';}).join('')+'</div>';
};

/* ---------- FUTURE PATH ---------- */
SCREENS.future = function(){
  var steps=[
    {when:'This term', title:'Finish the syllabus once', desc:'Tick every chapter in My Study, one subject at a time.'},
    {when:'Next term', title:'Take mock tests', desc:'Two timed mock tests, then revise only the weak topics.'},
    {when:'This year', title:'Build a small portfolio', desc:'Finish one project in Project Studio and write what you learned.'},
    {when:'After school', title:'Explore courses & scholarships', desc:'Compare options, note deadlines, and check requirements from official sources — never assume.'},
    {when:'Long term', title:'Pick a direction, keep learning', desc:'Careers change. Keep practising one skill every week and review your goals monthly.'}
  ];
  return '<h2 class="page">Future Path</h2><p class="muted">A simple timeline, not a prediction. Steps are suggestions — check real requirements from official sources before deciding.</p>'
  +'<div class="list">'+steps.map(function(s,i){return '<div class="row-item"><span class="chip '+(i%2?'blue':'lav')+'">'+esc(s.when)+'</span><div style="flex:1"><b>'+esc(s.title)+'</b><div class="small muted">'+esc(s.desc)+'</div></div><span style="font-size:20px">→</span></div>';}).join('')+'</div>'
  +'<div class="card" style="margin-top:16px"><h3>🎯 Linked goals</h3>'+state.goals.map(function(g){return '<div class="bar-row"><span>'+esc(g.title)+'</span><b>'+g.progress+'%</b></div><div class="progress"><i style="width:'+g.progress+'%"></i></div>';}).join('')+'<button class="btn sm" data-nav="goals" style="margin-top:10px">Open Goals →</button></div>';
};

/* ---------- SETTINGS ---------- */
SCREENS.settings = function(){
  return '<h2 class="page">Settings</h2>'
  +'<div class="grid grid2"><div class="card"><h3>🎨 Appearance</h3><p class="muted small">Theme is saved on this device.</p><div class="pill-row"><button class="btn" data-theme-set="light">☀️ Light</button><button class="btn" data-theme-set="dark">🌙 Dark</button></div>'
  +'<h3 style="margin-top:18px">⏱️ Default focus length</h3><div class="pill-row">'+[15,25,50].map(function(m){return '<button class="pill'+(state.prefs.focusMinutes===m?' active':'')+'" data-focus-default="'+m+'">'+m+' min</button>';}).join('')+'</div></div>'
  +'<div class="card"><h3>💾 Your data</h3><p class="small">Everything is stored only in this browser (localStorage, key <code>'+KEY+'</code>). Nothing is sent anywhere.</p>'
  +'<p class="small muted">Counts: '+state.tasks.length+' tasks · '+state.notes.length+' notes · '+state.events.length+' events · '+state.projects.length+' projects · '+state.goals.length+' goals · '+state.focusSessions.length+' focus sessions</p>'
  +'<div class="pill-row"><button class="btn" data-action="export">⬇ Export my data (JSON)</button><button class="btn coral" data-action="reset">Reset demo data</button></div></div></div>'
  +'<div class="card" style="margin-top:16px"><h3>📱 Install as an app (PWA)</h3><p class="small">On Android Chrome: menu → <b>Add to Home screen</b> / <b>Install app</b>. On iPhone Safari: Share → <b>Add to Home Screen</b>. Once installed it opens full-screen and works offline.</p>'
  +'<h3>About</h3><p class="small muted">StudentOS (public demo) v1.0 · Free &amp; open source (MIT) · Sample data only — no personal information. Built with plain HTML, CSS and JavaScript. No trackers, no accounts.</p></div>';
};

/* ---------- MODALS ---------- */
function openModal(html){
  $('#modalRoot').innerHTML='<div class="modal-back" data-close-modal><div class="modal" onclick="event.stopPropagation()">'+html+'</div></div>';
}
function closeModal(){ $('#modalRoot').innerHTML=''; }
function eventForm(existing){
  var e=existing||{title:'',date:todayStr(),start:'16:00',end:'17:00',color:'blue',repeat:'none'};
  openModal('<h3>'+(existing?'Edit event':'New event')+'</h3><form data-form="event" data-id="'+(existing?existing.id:'')+'">'
  +'<label>Title</label><input name="title" type="text" required value="'+esc(e.title)+'">'
  +'<label>Date</label><input name="date" type="date" required value="'+esc(e.date)+'">'
  +'<div style="display:flex;gap:10px"><div style="flex:1"><label>Start</label><input name="start" type="time" required value="'+esc(e.start)+'"></div><div style="flex:1"><label>End</label><input name="end" type="time" required value="'+esc(e.end)+'"></div></div>'
  +'<label>Colour</label><select name="color">'+['lav','blue','mint','coral','yellow'].map(function(c){return '<option value="'+c+'"'+(e.color===c?' selected':'')+'>'+c+'</option>';}).join('')+'</select>'
  +'<label>Repeat</label><select name="repeat">'+['none','weekly'].map(function(r){return '<option value="'+r+'"'+(e.repeat===r?' selected':'')+'>'+r+'</option>';}).join('')+'</select>'
  +'<div class="pill-row" style="margin-top:16px"><button class="btn primary">Save event</button><button type="button" class="btn ghost" data-close-modal>Cancel</button></div></form>');
}
function noteAI(kind){
  var n=state.notes.find(function(x){return x.id===selectedNote;}); if(!n) return;
  var out=$('#aiOut'); if(!out) return;
  var body=n.body, sents=body.split('.').map(function(s){return s.trim();}).filter(function(s){return s.length>10;});
  var html='';
  if(kind==='summarise') html='<b>Summary (from your note, original unchanged):</b><p>'+esc(sents.slice(0,2).join('. '))+ (sents.length?'.':'') +'</p>';
  else if(kind==='ideas') html='<b>Key ideas:</b><ul>'+sents.slice(0,4).map(function(s){return '<li>'+esc(s)+'.</li>';}).join('')+'</ul>';
  else if(kind==='flashcards') html='<b>Flashcards:</b><ul>'+sents.slice(0,3).map(function(s,i){return '<li><b>Q'+(i+1)+':</b> What does this mean — “'+esc(s.slice(0,60))+'…”?</li>';}).join('')+'</ul><p class="small muted">Answers are in your note above.</p>';
  else html='<b>Practice questions:</b><ol>'+sents.slice(0,3).map(function(s){return '<li>Explain in your own words: '+esc(s)+'.</li>';}).join('')+'</ol>';
  out.innerHTML='<div class="card" style="box-shadow:none">'+html+'<p class="small muted">Generated locally from your note. Your original text was not changed.</p></div>';
}

/* ---------- GLOBAL EVENTS ---------- */
document.addEventListener('click', function(ev){
  var t=ev.target.closest('[data-nav],[data-action],[data-toggle-task],[data-del-task],[data-toggle-chapter],[data-open-subject],[data-open-note],[data-open-project],[data-edit-event],[data-del-event],[data-planner-view],[data-planner-nav],[data-focus-min],[data-focus-toggle],[data-focus-break],[data-focus-reset],[data-focus-end],[data-chat],[data-new-chat],[data-buddy-quick],[data-ai-note],[data-del-note],[data-toggle-milestone],[data-toggle-ptask],[data-toggle-gmilestone],[data-theme-set],[data-focus-default],[data-note-folder],[data-close-modal],[data-goal-progress]');
  // nav
  var navEl=ev.target.closest('[data-nav]'); if(navEl){ go(navEl.getAttribute('data-nav')); return; }
  if(ev.target.closest('[data-close-modal]') && !ev.target.closest('.modal')){ closeModal(); return; }
  if(!t) return;
  var act=t.getAttribute('data-action');
  if(act==='new-task'){ go('home'); setTimeout(function(){ var f=document.querySelector('[data-form="task"] input'); if(f) f.focus(); },80); return; }
  if(act==='new-note'){ var nn={id:uid(), title:'Untitled note', folder:'General', tags:[], pinned:false, fav:false, updated:todayStr(), body:''}; state.notes.unshift(nn); selectedNote=nn.id; save(); go('notes'); return; }
  if(act==='new-event'){ eventForm(null); return; }
  if(act==='focus'){ go('focus'); return; }
  if(act==='back-subjects'){ selectedSubject=null; render(); return; }
  if(act==='back-projects'){ selectedProject=null; render(); return; }
  if(act==='new-project'){ var np={id:uid(), title:'New Project', desc:'Describe your project here.', status:'active', due:todayStr(), milestones:[{title:'Plan it',done:false}], tasks:[], resources:[]}; state.projects.unshift(np); selectedProject=np.id; save(); render(); return; }
  if(act==='new-goal'){ var ng={id:uid(), title:'New Goal', deadline:todayStr(), progress:0, milestones:[{title:'First step',done:false}], next:'Take the first step today'}; state.goals.unshift(ng); save(); render(); toast('Goal added'); return; }
  if(act==='export'){
    var blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}); var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='studentos-data.json'; a.click(); toast('Data exported'); return;
  }
  if(act==='reset'){
    if(confirm('Reset everything to the sample demo data? Your current data will be replaced.')){ state=seedData(); save(); selectedNote=null; selectedProject=null; selectedSubject=null; go('home'); toast('Demo data reset'); } return;
  }
  if(t.hasAttribute('data-toggle-task')){ var tk=state.tasks.find(function(x){return x.id===t.getAttribute('data-toggle-task');}); if(tk){ tk.done=!tk.done; if(tk.done) logActivity('Completed task: '+tk.title,'general'); save(); render(); } return; }
  if(t.hasAttribute('data-del-task')){ state.tasks=state.tasks.filter(function(x){return x.id!==t.getAttribute('data-del-task');}); save(); render(); toast('Task deleted'); return; }
  if(t.hasAttribute('data-toggle-chapter')){ var parts=t.getAttribute('data-toggle-chapter').split(':'); var s=subjectById(parts[0]); var ch=s.chapters.find(function(c){return c.id===parts[1];}); if(ch){ ch.done=!ch.done; if(ch.done) logActivity('Finished chapter: '+ch.title+' ('+s.name+')','study'); save(); render(); } return; }
  if(t.hasAttribute('data-open-subject')){ selectedSubject=t.getAttribute('data-open-subject'); render(); return; }
  if(t.hasAttribute('data-open-note')){ selectedNote=t.getAttribute('data-open-note'); if(route!=='notes') go('notes'); else render(); setTimeout(function(){ var ed=document.querySelector('#noteBody'); if(ed) ed.scrollIntoView({behavior:'smooth', block:'center'}); },80); return; }
  if(t.hasAttribute('data-open-project')){ selectedProject=t.getAttribute('data-open-project'); render(); return; }
  if(t.hasAttribute('data-edit-event')){ var ev1=state.events.find(function(x){return x.id===t.getAttribute('data-edit-event');}); if(ev1) eventForm(ev1); return; }
  if(t.hasAttribute('data-del-event')){ state.events=state.events.filter(function(x){return x.id!==t.getAttribute('data-del-event');}); save(); render(); toast('Event deleted'); return; }
  if(t.hasAttribute('data-planner-view')){ plannerView=t.getAttribute('data-planner-view'); render(); return; }
  if(t.hasAttribute('data-planner-nav')){ var n2=parseInt(t.getAttribute('data-planner-nav'),10); if(n2===0) plannerCursor=new Date(); else if(plannerView==='month') plannerCursor.setMonth(plannerCursor.getMonth()+n2); else if(plannerView==='day') plannerCursor.setDate(plannerCursor.getDate()+n2); else plannerCursor.setDate(plannerCursor.getDate()+7*n2); render(); return; }
  if(t.hasAttribute('data-focus-min')){ var m=parseInt(t.getAttribute('data-focus-min'),10); focus.total=m*60; focus.left=m*60; focus.running=false; clearInterval(focus.timer); render(); return; }
  if(t.hasAttribute('data-focus-toggle')){ focus.running=!focus.running; if(focus.running){ focus.timer=setInterval(focusTick,1000); } else clearInterval(focus.timer); render(); return; }
  if(t.hasAttribute('data-focus-break')){ focus.mode='break'; focus.total=5*60; focus.left=5*60; focus.running=true; clearInterval(focus.timer); focus.timer=setInterval(focusTick,1000); render(); toast('Break — 5 minutes'); return; }
  if(t.hasAttribute('data-focus-reset')){ focus.running=false; clearInterval(focus.timer); focus.left=focus.total; render(); return; }
  if(t.hasAttribute('data-focus-end')){ if(focus.total-focus.left>=60){ var mins2=Math.max(1, Math.round((focus.total-focus.left)/60)); state.focusSessions.push({date:todayStr(), minutes:mins2, subject:focus.subject, task:focus.task||'Focus session'}); logActivity('Completed a '+mins2+'-min focus session','focus'); save(); toast('Session logged — '+mins2+' min'); } focus.running=false; clearInterval(focus.timer); focus.left=focus.total; render(); return; }
  if(t.hasAttribute('data-chat')){ selectedChat=parseInt(t.getAttribute('data-chat'),10); render(); return; }
  if(t.hasAttribute('data-new-chat')){ state.chats.unshift({id:uid(), title:'New chat', messages:[]}); selectedChat=0; save(); render(); return; }
  if(t.hasAttribute('data-buddy-quick')){ askBuddy(t.getAttribute('data-buddy-quick')); return; }
  if(t.hasAttribute('data-ai-note')){ noteAI(t.getAttribute('data-ai-note')); return; }
  if(t.hasAttribute('data-del-note')){ state.notes=state.notes.filter(function(x){return x.id!==t.getAttribute('data-del-note');}); selectedNote=null; save(); render(); toast('Note deleted'); return; }
  if(t.hasAttribute('data-toggle-milestone')){ var pm=t.getAttribute('data-toggle-milestone').split(':'); var pr=state.projects.find(function(x){return x.id===pm[0];}); var mi=pr.milestones[parseInt(pm[1],10)]; mi.done=!mi.done; save(); render(); return; }
  if(t.hasAttribute('data-toggle-ptask')){ var pp=t.getAttribute('data-toggle-ptask').split(':'); var pr2=state.projects.find(function(x){return x.id===pp[0];}); var tk2=pr2.tasks[parseInt(pp[1],10)]; tk2.done=!tk2.done; save(); render(); return; }
  if(t.hasAttribute('data-toggle-gmilestone')){ var gm=t.getAttribute('data-toggle-gmilestone').split(':'); var g=state.goals[parseInt(gm[0],10)]; g.milestones[parseInt(gm[1],10)].done=!g.milestones[parseInt(gm[1],10)].done; var doneN=g.milestones.filter(function(x){return x.done;}).length; g.progress=Math.round(doneN/g.milestones.length*100); save(); render(); return; }
  if(t.hasAttribute('data-theme-set')){ state.prefs.theme=t.getAttribute('data-theme-set'); save(); applyTheme(); render(); return; }
  if(t.hasAttribute('data-focus-default')){ state.prefs.focusMinutes=parseInt(t.getAttribute('data-focus-default'),10); focus.total=state.prefs.focusMinutes*60; focus.left=focus.total; save(); render(); toast('Default focus: '+state.prefs.focusMinutes+' min'); return; }
  if(t.hasAttribute('data-note-folder')){ var f=t.getAttribute('data-note-folder'); window._noteFolder=f; if(f==='All'){ window._noteQ=''; } else { window._noteQ=f; } render(); return; }
});
function askBuddy(q){
  var chat=state.chats[selectedChat]||state.chats[0];
  chat.messages.push({role:'user', text:q});
  var r=buddyReply(q);
  chat.messages.push({role:'buddy', text:r.text, sources:r.sources});
  save(); render();
  setTimeout(function(){ var log=$('#chatLog'); if(log) log.scrollTop=log.scrollHeight; },60);
}
document.addEventListener('submit', function(ev){
  var f=ev.target; ev.preventDefault();
  var kind=f.getAttribute('data-form'); if(!kind) return;
  var fd=new FormData(f);
  if(kind==='task'){
    state.tasks.unshift({id:uid(), title:String(fd.get('title')||'').trim(), subject:String(fd.get('subject')||'math'), date:String(fd.get('date')||todayStr()), done:false, priority:'medium'});
    save(); logActivity('Added task: '+String(fd.get('title')||''),'general'); render(); toast('Task added ✓');
  } else if(kind==='buddy'){ askBuddy(String(fd.get('q')||'').trim()); }
  else if(kind==='event'){
    var id=f.getAttribute('data-id');
    var vals={title:String(fd.get('title')), date:String(fd.get('date')), start:String(fd.get('start')), end:String(fd.get('end')), color:String(fd.get('color')), repeat:String(fd.get('repeat'))};
    if(id){ var e=state.events.find(function(x){return x.id===id;}); if(e) Object.assign(e, vals); }
    else state.events.push(Object.assign({id:uid()}, vals));
    save(); closeModal(); render(); toast('Event saved ✓');
  } else if(kind==='ptask'){
    var pr=state.projects.find(function(x){return x.id===f.getAttribute('data-project');}); if(pr){ pr.tasks.push({title:String(fd.get('title')), done:false}); save(); render(); }
  } else if(kind==='skill-log'){
    var sk=state.skills[parseInt(f.getAttribute('data-skill'),10)]; var mins=parseInt(fd.get('minutes'),10)||0;
    sk.minutes+=mins; sk.logs.push({date:todayStr(), minutes:mins, note:String(fd.get('note')||'')}); save(); logActivity('Practised '+sk.name+' for '+mins+' min','study'); render(); toast('Practice logged ✓');
  } else if(kind==='skill'){
    state.skills.push({id:uid(), name:String(fd.get('name')), level:'Beginner', minutes:0, logs:[]}); save(); render(); toast('Skill added');
  }
});
document.addEventListener('input', function(ev){
  if(ev.target && ev.target.hasAttribute && ev.target.hasAttribute('data-goal-progress')){
    var i=parseInt(ev.target.getAttribute('data-goal-progress'),10); state.goals[i].progress=parseInt(ev.target.value,10); save();
    var b=ev.target.closest('.card'); if(b){ var num=b.querySelector('.bar-row b'); if(num) num.textContent=state.goals[i].progress+'%'; var bar=b.querySelector('.progress>i'); if(bar) bar.style.width=state.goals[i].progress+'%'; }
  }
});
/* ---------- Command palette (Ctrl/Cmd+K) ---------- */
var PALETTE_CMDS = [
  {label:'Add a task', hint:'Task', run:function(){ closePalette(); go('home'); setTimeout(function(){ var f=document.querySelector('[data-form="task"] input'); if(f) f.focus(); },80); }},
  {label:'New note', hint:'Notes', run:function(){ closePalette(); document.querySelector('[data-action="new-note"]').click(); }},
  {label:'Start a focus session', hint:'Focus', run:function(){ closePalette(); go('focus'); }},
  {label:'Open Planner', hint:'Planner', run:function(){ closePalette(); go('planner'); }},
  {label:'Open My Study', hint:'Study', run:function(){ closePalette(); go('study'); }},
  {label:'Ask Buddy AI', hint:'Buddy', run:function(){ closePalette(); go('buddy'); }},
  {label:'New project', hint:'Projects', run:function(){ closePalette(); go('projects'); }},
  {label:'Open Goals', hint:'Goals', run:function(){ closePalette(); go('goals'); }},
  {label:'Open Analytics', hint:'Analytics', run:function(){ closePalette(); go('analytics'); }},
  {label:'Toggle light / dark theme', hint:'Theme', run:function(){ closePalette(); $('#themeBtn').click(); }}
];
var paletteSel = 0;
function paletteItems(q){
  q=(q||'').toLowerCase();
  return PALETTE_CMDS.filter(function(c){ return !q || c.label.toLowerCase().includes(q); });
}
function renderPalette(){
  var q=$('#paletteInput').value;
  var items=paletteItems(q);
  paletteSel=Math.min(paletteSel, Math.max(0, items.length-1));
  $('#paletteList').innerHTML = items.length ? items.map(function(c,i){
    return '<button class="palette-item'+(i===paletteSel?' sel':'')+'" data-palette="'+i+'"><span>'+esc(c.label)+'</span><span class="kbd">'+esc(c.hint)+'</span></button>';
  }).join('') : '<div class="empty">No matching command.</div>';
}
function openPalette(){ var b=$('#paletteBack'); if(!b) return; b.classList.remove('hidden'); paletteSel=0; renderPalette(); var inp=$('#paletteInput'); inp.value=''; setTimeout(function(){ inp.focus(); },30); }
function closePalette(){ var b=$('#paletteBack'); if(b) b.classList.add('hidden'); }
document.addEventListener('keydown', function(ev){
  if((ev.ctrlKey||ev.metaKey) && ev.key.toLowerCase()==='k'){ ev.preventDefault(); openPalette(); return; }
  if(ev.key==='Escape'){ closePalette(); closeModal(); return; }
  if(!$('#paletteBack').classList.contains('hidden')){
    var items=paletteItems($('#paletteInput').value);
    if(ev.key==='ArrowDown'){ ev.preventDefault(); paletteSel=Math.min(paletteSel+1, items.length-1); renderPalette(); }
    else if(ev.key==='ArrowUp'){ ev.preventDefault(); paletteSel=Math.max(paletteSel-1, 0); renderPalette(); }
    else if(ev.key==='Enter'){ ev.preventDefault(); if(items[paletteSel]) items[paletteSel].run(); }
  }
});
$('#globalSearch').addEventListener('input', function(){
  var q=this.value.trim().toLowerCase(); if(!q) return;
  // live search: jump to Notes with the query, or show a toast with counts
  window._noteQ=this.value;
});
$('#globalSearch').addEventListener('keydown', function(e){
  if(e.key==='Enter'){ go('notes'); setTimeout(function(){ var s=$('#noteSearch'); if(s){ s.focus(); } },80); }
});
$('#themeBtn').addEventListener('click', function(){
  state.prefs.theme = state.prefs.theme==='dark' ? 'light' : 'dark'; save(); applyTheme();
});
$('#bellBtn').addEventListener('click', function(){
  var t=todayStr(); var overdue=state.tasks.filter(function(x){return !x.done && x.date<t;}).length;
  var upcoming=state.events.filter(function(x){return x.date>=t;}).slice(0,3);
  openModal('<h3>🔔 Notifications</h3>'+(overdue?'<p>⚠ '+overdue+' overdue task(s).</p>':'<p>✅ Nothing overdue.</p>')
  +(upcoming.length?'<p class="small muted">Next up:</p>'+upcoming.map(function(e){return '<div class="bar-row"><span>'+esc(e.title)+'</span><span>'+fmtDate(e.date)+' '+esc(e.start)+'</span></div>';}).join(''):'')
  +'<div class="pill-row" style="margin-top:14px"><button class="btn primary" data-close-modal>Done</button></div>');
  // wire Done button
  var btn=document.querySelector('.modal [data-close-modal]'); if(btn) btn.addEventListener('click', closeModal);
});

$('#paletteInput').addEventListener('input', function(){ paletteSel=0; renderPalette(); });
$('#paletteBack').addEventListener('click', function(ev){ if(ev.target===$('#paletteBack')) closePalette(); });
$('#paletteList').addEventListener('click', function(ev){
  var b=ev.target.closest('[data-palette]'); if(!b) return;
  var items=paletteItems($('#paletteInput').value);
  var cmd=items[parseInt(b.getAttribute('data-palette'),10)]; if(cmd) cmd.run();
});

/* ---------- INIT ---------- */
focus.total=(state.prefs.focusMinutes||25)*60; focus.left=focus.total;
applyTheme();
render();
