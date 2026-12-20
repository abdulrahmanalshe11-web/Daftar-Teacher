const paths={
book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
cal:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 5h2m4 0h3',
check:'M20 12v8H4V4h12M9 11l3 3 9-10',
chart:'M4 20v-7m6 7V5m6 15V9m5 11H2',
copy:'M8 8h13v13H8zM4 16H3V3h13v1',
edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
plus:'M12 5v14M5 12h14',x:'M6 6l12 12M6 18 18 6',
right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',
users:'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 21v-2q0-5 8-5t8 5v2m0-17q6 4 0 8m2 3q3 1 2 6',
clip:'M20 11 11 20a6 6 0 0 1-8-8l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l9-9',
pc:'M2 4h20v13H2zM12 17v4m-5 0h10',
code:'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
cap:'M2 9l10-5 10 5-10 5zM6 12v5q6 5 12 0v-5m4-3v8',
out:'M14 3h7v7m0-7L10 14m0-10H4v16h16v-6',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
file:'M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h4',
settings:'M3 7h5m4 0h9M8 5h4v4H8zM3 17h10m4 0h4m-8-2h4v4h-4z'}
const I=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>', E=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),B=(t,a,k='',c='plain',title=t)=>'<button type="button" class="'+c+'" onclick="'+a+'" aria-label="'+E(title)+'" title="'+E(title)+'">'+(k?I(k):'')+E(t)+'</button>', $=id=>document.getElementById(id),get=id=>$(id).value.trim(), clone=structuredClone
const grades=['أول متوسط','ثالث متوسط','أول ثانوي','ثالث ثانوي'],sub=['Digital Skills','Digital Technology','حاسب آلي'],nums=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة'],states=['لم تُحضّر','جاهزة','مكتملة','مؤجلة'],types=['عرض البوربوينت','صورة الملخص','فيديو الحصة'],platforms=['مدرستي','كشوف','تحضيري'],tabs=['الرئيسية','جدول الحصص','المهام','المنهج','القوالب','المواد','ملف الإنجاز','الكشوف']
const today=()=>new Date(Date.now()+10800000).toISOString().slice(0,10),dateObj=d=>new Date(d+'T12:00:00Z'),fmt=d=>dateObj(d).toLocaleDateString('ar-EG-u-nu-latn',{dateStyle:'full',timeZone:'UTC'})
let date=today(),page=0,filter=-1,subject=-1
if([5,6].includes(dateObj(date).getUTCDay()))date=shift(7-dateObj(date).getUTCDay())
function shift(n){return new Date(+dateObj(date)+86400000*n).toISOString().slice(0,10)}
let db=JSON.parse(localStorage.getItem('daftar-open-v1'))||{days:{},rosters:{},templates:[],links:['https://schools.madrasati.sa/','',''],tasks:['إعداد الخطة الأسبوعية','متابعة الاختبارات المركزية','تحديث ملفات الأدلة'].map(t=>({t,done:false})),courses:[['إدخال البيانات في إكسل','تنسيق الجداول','الصيغ والدوال'],['البرمجة بلغة بايثون','صيانة الأجهزة','التخزين السحابي'],['جدار الحماية','التقنية والمجتمع'],['تصميم تطبيق باستخدام MIT App Inventor','اختبار التطبيق']].map(a=>a.map(t=>({t,done:false})))}
function sample(){return [0,1,2,3,0,1,2].map((g,i)=>({g,s:g>>1,sec:i>3?'ب':'أ',time:['07:00','07:45','08:30','09:35','10:20','11:05','11:50'][i],title:db.courses[g][[0,1,1,0,0,1,1][i]]?.t||'',status:0,files:[],att:[],note:''}))}
let day
function openDay(d){if(!d)return;date=d;day=db.days[d]||{rows:sample(),demo:true};if(db.auto&&!day.demo&&makeDrafts())persistLocal();render()}
function save(change=false){for(let c of db.circulars){let t=db.tasks.find(t=>t.cid===c.id);if(t)c.done=t.done}if(change)db.days[date]=day;try{persistLocal()}catch{alert('تعذّر الحفظ. تحقق من مساحة المتصفح.');return false}box.close();render();return true}
function go(i){if(i===7)reportDate=date;page=i;filter=subject=-1;render();scrollTo(0,0)}
function sel(id,list,val,action='',first=''){return '<select id="'+id+'" onchange="'+action+'">'+(first?'<option value="-1">'+first+'</option>':'')+list.map((t,i)=>'<option value="'+i+'" '+(i==val?'selected':'')+'>'+E(t)+'</option>').join('')+'</select>'}
function field(id,label,v='',type='text'){return '<label>'+label+'<input id="'+id+'" type="'+type+'" value="'+E(v)+'"></label>'}
function modal(title,html){box.innerHTML='<div class="line"><h2>'+E(title)+'</h2>'+B('','box.close()','x','plain','إغلاق')+'</div><div class="stack">'+html+'</div>';if(!box.open)box.showModal();box.scrollTop=0}
function metric(k,n,t){return '<div class="metric"><span class="icon">'+I(k)+'</span><div><b>'+n+'</b><span>'+t+'</span></div></div>'}
function render(){
let rows=day.rows,done=db.tasks.filter(x=>x.done).length,ready=rows.filter(r=>[1,2].includes(r.status)).length
head.innerHTML='<div class="brand"><span class="logo">'+I('book')+'</span>دفتر المعلّم</div><nav>'+tabs.map((t,i)=>B(t,'go('+i+')',['grid','cal','check','chart','copy','book','file','users'][i],page===i?'active':'plain')).join('')+'</nav><div class="flex">'+B('','platformSettings()','settings','plain','إعدادات المنصات')+'<span class="avatar">م</span><b class="name">المعلّم</b></div>'
if(page>=5){main.innerHTML=extraBar()+(page===8?circularPage():page===9?prepPage():hub());return}
let nav='<div class="flex datebar">'+B('','openDay(shift(-1))','right','','اليوم السابق')+'<label class="date flex">'+I('cal')+fmt(date)+'<input aria-label="اختيار التاريخ" type="date" value="'+date+'" onchange="openDay(this.value)"></label>'+B('','openDay(shift(1))','left','','اليوم التالي')+B('اليوم','openDay(today())','','')+'</div>'
let html='<div class="line top"><h1>'+(['خطة اليوم','جدول الحصص','مهام الإدارة','متابعة المنهج','قوالب الجدول'][page])+'</h1>'+(page===2?B('إضافة مهمة','task(-1)','plus','primary'):page===3?'':nav)+'</div>'
if(!page)html+='<section class="hero"><h2>مرحبًا بك في دفتر المعلّم</h2><p>'+(date===today()?'ملخص اليوم':'ملخص '+fmt(date).split('،')[0])+' قبل الدوام</p><div class="metrics">'+metric('cal',rows.length,'حصص دراسية')+metric('check',ready+' من 7','حصص محضّرة')+metric('clock',7-ready,'تحتاج تحضيرًا')+metric('file',db.tasks.length-done+db.resources.filter(x=>!x.portfolio&&x.k===8&&!x.sample&&!x.done&&(!x.when||x.when<=date)).length,'مهام متبقية')+'</div></section>'
if(!page)html+='<div class="quick">'+['تحضير وموارد المواد','ملف إنجاز المعلم','كشوف الطلاب'].map((t,i)=>B(t,'go('+(i+5)+')',['book','file','users'][i],'')).join('')+'</div>'
if(page<2)html+='<div class="'+(page?'':'grid')+'"><article><div class="line pad wrapline"><h2 class="flex"><span class="green">'+I('cal')+'</span>جدول الحصص</h2><div class="flex">'+B('القوالب','go(4)','copy','')+B('تعديل الجدول','schedule()','edit','primary')+'</div></div>'+(page?'<div class="flex pad">'+sel('grade',grades,filter,'filter=+this.value;render()','كل الصفوف')+sel('subject',sub,subject,'subject=+this.value;render()','كل المواد')+'</div>':'')+'<div class="row labels"><span>الحصة</span><span>الصف والمادة</span><span>الدرس</span><span>الحالة</span><span>الحضور والملفات</span></div>'+(rows.map((r,i)=>(filter<0||r.g===filter)&&(subject<0||r.s===subject)?row(r,i):'').join('')||'<p class="pad">لا توجد حصص مطابقة.</p>')+(day.demo?'<div class="pad muted">جدول نموذجي • عدّل الأوقات والدروس حسب جدولك.</div>':'')+'</article>'+(page?'':'<aside>'+tasks(done)+shortcuts()+'</aside>')+'</div>'
if(page===2)html+=tasks(done)+'<h2>مهام المواد</h2><br>'+cards(db.resources.filter(x=>!x.portfolio&&x.k===8))
if(page===3)html+='<p class="muted">عدّل قائمة الدروس النموذجية حسب منهجك. يُحتسب الدرس مرة واحدة عند إكمال حصة مطابقة، ويمكنك تعديل الإنجاز يدويًا.</p><br><div class="two">'+grades.map(course).join('')+'</div>'
if(page===4)html+='<article class="pad stack"><h2>حفظ جدول التاريخ المحدد</h2><p>يشمل القالب الدروس والملفات والملاحظات، ويبدأ بحضور فارغ وحالة تحضير جديدة.</p>'+field('tpl','اسم القالب',fmt(date).split('،')[0])+B('حفظ كقالب','addTemplate()','copy','primary')+'</article>'+db.templates.map((t,i)=>'<article class="pad line wrapline"><b>'+E(t.name)+'</b><div class="flex">'+B('تطبيق على التاريخ المحدد','applyTemplate('+i+')','','primary')+B('حذف','removeTemplate('+i+')','','red')+'</div></article>').join('')
main.innerHTML=extraBar()+html}
function row(r,i){return '<div class="row"><div><b>'+nums[i]+'</b><small><bdi>'+r.time+'</bdi></small></div><div class="flex"><span class="icon c'+r.g+'">'+I(['pc','code','book','cap'][r.g])+'</span><div><b>'+grades[r.g]+' '+E(r.sec)+'</b><small>'+sub[r.s]+'</small></div></div>'+B(r.title||'تحديد الدرس','edit('+i+')','','plain lesson')+B(states[r.status],'statusBox('+i+')','','pill p'+r.status)+'<div class="tools">'+B('','attendance('+i+')','users',r.att.length?'green plain':'plain','الحضور '+nums[i])+B('','files('+i+')','clip',r.files.some(Boolean)?'green plain':'plain','ملفات '+nums[i])+'</div></div>'}
function tasks(n){return '<article class="pad"><div class="line"><h2 class="flex"><span class="green">'+I('check')+'</span>مهام الإدارة</h2>'+B('','task(-1)','plus','','إضافة مهمة')+'</div><div class="bar"><div style="width:'+100*n/(db.tasks.length||1)+'%"></div></div><small>أنجزت '+n+' من '+db.tasks.length+' مهام</small>'+db.tasks.map((t,i)=>'<div class="flex task"><input aria-label="إنجاز المهمة" type="checkbox" '+(t.done?'checked':'')+' onchange="db.tasks['+i+'].done=this.checked;save()">'+B(t.t,'task('+i+')','','plain '+(t.done?'done':''))+'</div>').join('')+'</article>'}
function task(i){if(db.tasks[i]?.cid)return cForm(db.circulars.findIndex(x=>x.id===db.tasks[i].cid));modal(i<0?'إضافة مهمة':'تعديل المهمة',field('taskName','المهمة',db.tasks[i]?.t)+B('حفظ','saveTask('+i+')','','primary')+(i<0?'':B('حذف المهمة','db.tasks.splice('+i+',1);save()','','red')))}
function saveTask(i){let t=get('taskName');if(!t)return;if(i<0)db.tasks.push({t,done:false});else db.tasks[i].t=t;save()}
function shortcuts(){return '<article class="pad"><div class="line"><h2>روابط سريعة</h2>'+B('','platformSettings()','edit','plain','تعديل الروابط')+'</div>'+platforms.map((t,i)=>'<a class="shortcut" '+(db.links[i]?'href="'+E(db.links[i])+'" target="_blank" rel="noopener noreferrer"':'href="#" onclick="platformSettings();return false"')+'><span class="icon c'+[3,0,1][i]+'">'+I(['cap','users','book'][i])+'</span>'+t+I(db.links[i]?'out':'plus')+'</a>').join('')+'</article>'}
function platformSettings(){modal('روابط المنصات',platforms.map((t,i)=>field('link'+i,t,db.links[i],'url')).join('')+B('حفظ الروابط','saveLinks()','','primary'))}
function valid(u){try{return ['http:','https:'].includes(new URL(u).protocol)}catch{return false}}
function saveLinks(){let a=platforms.map((t,i)=>get('link'+i));if(a.some(u=>u&&!valid(u)))return alert('أدخل رابطًا كاملًا يبدأ بـ https://');db.links=a;save()}
function schedule(){modal('تعديل الجدول',day.rows.map((r,i)=>'<div class="line"><b>'+nums[i]+'</b><span>'+grades[r.g]+' '+E(r.sec)+'</span><bdi>'+r.time+'</bdi>'+B('تعديل','edit('+i+',true)','edit','')+'</div>').join('')+B('اعتماد الجدول','day.demo=false;save(true)','','primary'))}
function choices(){let g=+$('g').value;$('lessons').innerHTML=db.courses[g].map(x=>'<option value="'+E(x.t)+'">').join('')}
function gradeChange(){$('s').value=+$('g').value>>1;$('titleInput').value='';choices()}
function edit(i,back=false){let r=day.rows[i];modal('الحصة '+nums[i],'<div class="two"><label>الصف'+sel('g',grades,r.g,'gradeChange()')+'</label>'+field('sec','الشعبة',r.sec)+field('time','وقت البداية',r.time,'time')+'<label>المادة'+sel('s',sub,r.s)+'</label></div><label>عنوان الدرس<input id="titleInput" value="'+E(r.title)+'" list="lessons"><datalist id="lessons"></datalist></label><label>ملاحظات التحضير<textarea id="note">'+E(r.note)+'</textarea></label><label>حالة الحصة'+sel('st',states,r.status)+'</label>'+B('حفظ الحصة','saveRow('+i+','+back+')','','primary')+B('حفظ وتحضير تلقائي','saveRow('+i+',false);if(!box.open){prepIndex='+i+';go(9)}','book','active'));choices()}
function complete(r){if(r.status===2&&r.title){let a=db.courses[r.g],x=a.find(x=>x.t===r.title);if(x)x.done=true;else a.push({t:r.title,done:true})}}
function saveRow(i,back){
  const r=day.rows[i], g=+get('g'), sec=get('sec'), title=get('titleInput'), s=+get('s')
  const changed=title!==r.title||g!==r.g||s!==r.s
  let note=get('note'), status=+get('st')
  if(!get('time'))return alert('حدد وقت الحصة')
  if(changed && note && note===r.note.trim()){
    if(!confirm('تغيّر الدرس. هل تريد مسح التحضير السابق؟ للإبقاء عليه، ألغِ وعدّل النص قبل الحفظ.'))return
    note=''
  }
  if((g!==r.g||sec!==r.sec)&&r.att.length){
    if(!confirm('سيُمسح حضور هذه الحصة عند تغيير الصف أو الشعبة. متابعة؟'))return
    r.att=[]
  }
  if(changed && status===r.status)status=0
  Object.assign(r,{g,sec,time:get('time'),s,title,note,status})
  complete(r)
  if(save(true)&&back)schedule()
}
function statusBox(i){modal('حالة الحصة '+nums[i],states.map((t,j)=>B(t,'changeStatus('+i+','+j+')',day.rows[i].status===j?'check':'','p'+j)).join(''))}
function changeStatus(i,j){let r=day.rows[i];r.status=j;complete(r);save(true)}
function course(t,i){let a=db.courses[i],n=a.filter(x=>x.done).length;return '<article class="pad"><div class="line"><h2>'+t+'</h2>'+B('درس','lesson('+i+',-1)','plus','')+'</div><div class="bar"><div style="width:'+100*n/(a.length||1)+'%"></div></div><p>المنجز '+n+' من '+a.length+' · المتبقي '+(a.length-n)+'</p>'+a.map((x,j)=>'<div class="task flex"><input type="checkbox" aria-label="إنجاز الدرس" '+(x.done?'checked':'')+' onchange="db.courses['+i+']['+j+'].done=this.checked;save()">'+B(x.t,'lesson('+i+','+j+')','','plain '+(x.done?'done':''))+'</div>').join('')+'</article>'}
function lesson(i,j){modal(grades[i],field('lessonName','عنوان الدرس',db.courses[i][j]?.t)+B('حفظ','saveLesson('+i+','+j+')','','primary')+(j<0?'':B('حذف من المنهج','db.courses['+i+'].splice('+j+',1);save()','','red')))}
function saveLesson(i,j){let a=db.courses[i],t=get('lessonName');if(!t||a.some((x,k)=>x.t===t&&k!==j))return alert('أدخل اسم درس غير مكرر');if(j<0)a.push({t,done:false});else a[j].t=t;save()}
function addTemplate(){let name=get('tpl');if(!name)return;db.templates.push({name,rows:day.rows.map(r=>({...clone(r),att:[],status:0}))});save()}
function applyTemplate(i){if(db.days[date]&&!confirm('استبدال الجدول وبيانات الحضور لهذا التاريخ؟'))return;day={rows:clone(db.templates[i].rows),demo:false};save(true);go(0)}
function removeTemplate(i){if(confirm('حذف القالب؟')){db.templates.splice(i,1);save()}}
let students=[]
function rollKey(r){return r.g+'-'+r.sec}
function attendance(i){let r=day.rows[i];students=r.att.length?clone(r.att):(db.rosters[rollKey(r)]||[]).map(name=>({name,state:0}));roll(i)}
function roll(i){let r=day.rows[i];modal('حضور '+grades[r.g]+' '+r.sec+' • '+nums[i],'<label>أسماء الطلاب، كل اسم في سطر<textarea id="names" rows="3" placeholder="اكتب أو الصق قائمة الشعبة"></textarea></label>'+B('إضافة للقائمة','addNames('+i+')','plus','')+(students.length?B('تحديد الجميع حاضرين','students.forEach(x=>x.state=1);roll('+i+')','check','active')+students.map((x,j)=>'<div class="line"><span style="overflow-wrap:anywhere">'+E(x.name)+'</span><div class="flex">'+sel('student'+j,['لم يُسجّل','حاضر','غائب','متأخر','بعذر'],x.state,'students['+j+'].state=+this.value;countRoll()')+B('','students.splice('+j+',1);roll('+i+')','x','plain','حذف الطالب من القائمة')+'</div></div>').join(''):'')+'<small id="count"></small><small>تُحفظ القائمة والحضور في هذا المتصفح فقط.</small>'+B('حفظ الحضور','saveRoll('+i+')','','primary'));countRoll()}
function countRoll(){$('count').textContent=['لم يُسجّل','حاضر','غائب','متأخر','بعذر'].map((t,j)=>t+' '+students.filter(x=>x.state===j).length).join(' · ')}
function addNames(i){
  const incoming=get('names').split('\n').map(n=>n.trim()).filter(Boolean)
  const seen=new Set(students.map(x=>x.name))
  for(const name of incoming){
    if(seen.has(name)){
      alert('هناك أسماء مكررة. ميّز كل طالب برمز مختلف قبل الحفظ.')
      return false
    }
    seen.add(name)
  }
  students.push(...incoming.map(name=>({name,state:0})))
  roll(i)
  return true
}
function saveRoll(i){if(get('names')&&!addNames(i))return;let r=day.rows[i];r.att=clone(students);db.rosters[rollKey(r)]=students.map(x=>x.name);save(true)}
function localFile(mode,key,file){return new Promise((resolve,reject)=>{let req=indexedDB.open('daftar-open-files',1);req.onupgradeneeded=()=>req.result.createObjectStore('files');req.onerror=()=>reject(req.error);req.onsuccess=()=>{let tx=req.result.transaction('files',mode),obj=tx.objectStore('files'),q=file?obj.put(file,key):obj.get(key);tx.oncomplete=()=>{resolve(q.result);req.result.close()};tx.onabort=()=>reject(tx.error)}})}
function files(i){let r=day.rows[i];modal('ملفات الحصة '+nums[i],B('تحضير وموارد المادة','toSubject('+i+')','book','active')+'<p>'+E(r.title)+'</p><small>ارفع ملفًا على هذا الجهاز أو أضف رابطًا. الملفات المحلية متاحة في هذا المتصفح فقط.</small>'+types.map((t,j)=>{let f=r.files[j];return '<div class="stack"><b>'+t+'</b>'+(f?'<div class="line">'+(f.url?'<a target="_blank" rel="noopener noreferrer" href="'+E(f.url)+'">فتح الرابط</a>':B('تنزيل الملف','downloadFile('+i+','+j+')','file',''))+B('إزالة','unlinkFile('+i+','+j+')','','red')+'</div><small style="overflow-wrap:anywhere">'+E(f.name)+'</small>':'')+'<input aria-label="'+t+'" id="file'+j+'" type="file" accept="'+['.ppt,.pptx,.ppsx','image/*','video/*'][j]+'"><input id="url'+j+'" aria-label="رابط '+t+'" type="url" placeholder="https://" value="'+E(f?.url)+'"></div>'}).join('')+B('حفظ الملفات','saveFiles('+i+',this)','','primary'))}
function unlinkFile(i,j){day.rows[i].files[j]=null;save(true);files(i)}
async function downloadFile(i,j){try{let f=await fileStore('readonly',day.rows[i].files[j].key);let a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}catch{alert('الملف غير متاح على هذا الجهاز')}}
async function saveFiles(i,b){let r=day.rows[i],a=clone(r.files);b.disabled=true;try{for(let j=0;j<3;j++){let file=$('file'+j).files[0],url=get('url'+j);if(file){let key=crypto.randomUUID();await fileStore('readwrite',key,file);a[j]={key,name:file.name}}else if(url){if(!valid(url))return alert('تحقق من رابط '+types[j]);a[j]={url}}else if(a[j]?.url)a[j]=null}r.files=a;save(true)}catch{alert('تعذّر حفظ الملف محليًا. تحقق من المساحة أو استخدم رابطًا.')}finally{b.disabled=false}}
let G=0,S=0,K=0,sectionName='أ',reportDate=date,reportType=0,portfolioType=0
const categories=['تحضير الدروس','الباوربوينت','الكتب الإلكترونية','أوراق العمل','الواجبات','بنك الأسئلة','حل الكتاب','حل نهاية الوحدة','المهام','ملخصات وفيديوهات']
const evidence=['الخطط والتوزيع','التدريس والتقويم','نماذج أعمال الطلاب','التطوير المهني','المبادرات والأنشطة','الشهادات والشكر','الزيارات الصفية','الشراكة مع الأسرة','أدلة أخرى']
const sets=[
['إدخال البيانات في إكسل','يميّز الطالب بين النص والعدد ويحسب مجموع قيمتين.','اعرض جدولًا لعدد الكتب المستعارة. كيف نحسب مجموعها؟','اكتب 12 في B2 و8 في B3، ثم اكتب ‎=SUM(B2:B3)‎ في B4.','غيّر B3 إلى 10. ماذا يحدث للناتج؟','أنشئ جدول مصروفات لثلاثة أيام واحسب المجموع بصيغة.','ما عنوان الخلية في العمود B والصف الثالث؟','B3','ما ناتج جمع 12 و8؟','20، وبعد التعديل يصبح 22.'],
['صيانة الأجهزة والتخزين السحابي','يشخّص الطالب سببًا محتملًا لعطل ويحدّد صلاحية مشاركة مناسبة.','الشاشة سوداء ووحدة النظام تعمل. هل تعطل الحاسب كله؟','قارن بين انقطاع الإشارة وبطء البرامج. حدّد فحصًا أوليًا آمنًا لكل حالة.','اختر صلاحية زميل يحتاج قراءة ملف فقط وفسّر اختيارك.','صمّم جدولًا لمشكلتين وحلّين، واذكر فائدة وعيبًا للتخزين السحابي.','ما أول فحص عند ظهور رسالة «لا توجد إشارة»؟','تحقّق من مدخل الشاشة واتصال كابل العرض.','هل يحتاج القارئ صلاحية التعديل؟','لا، تكفي المشاهدة لحماية المحتوى من التغيير.'],
['التقنية والمجتمع','يحلّل الطالب أثر التقنية ويقترح حلًا للفجوة الرقمية.','كيف يتابع طالب درسًا عن بعد إذا كان اتصاله ضعيفًا؟','قارن بين التعلّم المباشر والدرس المسجّل من حيث الوقت واستهلاك البيانات.','اقترح بديلًا منخفض التكلفة لطالب لا يملك اتصالًا مستقرًا.','اكتب فقرة عن أثر إيجابي وآخر سلبي للتقنية وحل عملي.','ما الفجوة الرقمية؟','تفاوت فرص الوصول إلى التقنية والقدرة على استخدامها.','كيف نساعد طالبًا محدود الاتصال؟','نوفر ملخصًا خفيفًا قابلًا للتنزيل والعمل دون اتصال.'],
['تصميم تطبيق باستخدام MIT App Inventor','يربط الطالب حدث النقر بتغيير نص ويختبر التطبيق.','ما الذي يجعل الزر يستجيب للمستخدم؟','أضف Button وLabel، ثم اربط Button1.Click بتغيير Label1.Text إلى مرحبًا.','غيّر الرسالة، ثم سجّل النص قبل الضغط وبعده.','أنشئ زرًا ثانيًا يعيد النص إلى قيمته الأصلية وأرفق نتيجة الاختبار.','أين نرتب عناصر الشاشة؟','في المصمم Designer.','ما الحدث الذي ينفذ الأمر عند الضغط على الزر؟','Button1.Click، وتُحدّد الاستجابة في محرر اللبنات.']]
const slides=[]
const teacher='المعلّم',school='المدرسة'
function starter(){return sets.flatMap(([title,obj,warm,activity,check,home,q1,a1,q2,a2],g)=>[ [0,'الهدف التعليمي\n'+obj+'\nالتمهيد • 5 دقائق\n'+warm+'\nالنشاط الثنائي • 20 دقيقة\n'+activity+'\nالتطبيق الفردي • 15 دقيقة\n'+check+'\nالتقويم الختامي • 5 دقائق\n'+q1+'\nالواجب\n'+home],[3,'اسم الطالب ..........................    الشعبة ........\n\n١. '+warm+'\n...........................................................\n٢. '+activity+'\n...........................................................\n٣. '+check+'\n...........................................................'],[4,home+'\n\nمعيار الإنجاز • وضوح الخطوات وصحة النتيجة.'],[5,'١. '+q1+'\n٢. '+q2,a1+'\n٢. '+a2],[7,'مراجعة تدريبية من إعداد الدفتر، لا تتبع صفحات الكتاب.\n١. '+q1+'\n٢. '+q2,'١. '+a1+'\n٢. '+a2],[8,'مراجعة التطبيق العملي وتجهيز مثال للعرض قبل الحصة.']].map(([k,body,answer])=>({g,s:g>>1,k,title,body,answer:k===5?'١. '+answer:answer||'',sample:true}))).concat(slides.map(([g,file,title])=>({g,s:g>>1,k:1,title,file,body:'عرض من ملفاتك المحفوظة'})))}
db.resources??=starter()
db.reports??={}
db.profile??={name:teacher,school,term:'الفصل الدراسي الأول',bio:'معلم حاسب آلي'}
const labelSubject=()=>grades[G]+' • '+sub[S], resourceMatches=x=>!x.portfolio&&x.g===G&&x.s===S
function toSubject(i){let r=day.rows[i];G=r.g;S=r.s;K=0;box.close();go(5)}
function pickers(){return '<div class="flex"><label>الصف'+sel('hg',grades,G,'G=+this.value;S=G>>1;render()')+'</label><label>المادة'+sel('hs',sub,S,'S=+this.value;render()')+'</label></div>'}
function hub(){return '<div class="hub"><div class="line"><h1>'+['موارد المواد','ملف إنجاز المعلم','كشوف الطلاب'][page-5]+'</h1>'+B(page===7?'طباعة الكشف':page===6?'طباعة الملف':'إضافة مورد',page===7?'printReport()':page===6?'printPortfolio()':'resourceForm(-1)',page===5?'plus':'file','primary')+'</div>'+(page===5?materials():page===6?portfolio():reportView())+'</div>'}
function materials(){let list=db.resources.filter(resourceMatches)
return '<article class="pad stack">'+pickers()+'<div class="flex">'+categories.map((t,i)=>B(t+' · '+list.filter(x=>x.k===i).length,'K='+i+';render()','',K===i?'active':'')).join('')+'</div></article><div class="line"><h2>'+categories[K]+'</h2>'+B('إضافة '+(K===8?'مهمة':'ملف أو نص'),'resourceForm(-1)','plus','')+'</div>'+([2,6,7].includes(K)?'<div class="strip stack"><p>للوصول إلى نسخة المقرر، اختر الصف والفصل والمادة في مدرستي. أضف الكتاب أو الحل مع رقم الصفحة والوحدة لمطابقة الطبعة.</p><div class="flex"><a target="_blank" rel="noopener" href="https://madrasatibeta.moe.gov.sa/books">كتب مدرستي</a><a target="_blank" rel="noopener" href="https://www.moe.gov.sa/ar/services/unified-services-guide/courses">خدمة مقرراتي</a></div></div>':'')+cards(list.filter(x=>x.k===K))+linked()}
function linked(){let out='';for(let [d,v] of Object.entries(db.days))v.rows.forEach((r,i)=>{if(r.g!==G||r.s!==S)return;let use=K===0&&r.note||K===1&&r.files[0]||K===9&&r.files.slice(1).some(Boolean);if(use)out+='<article class="pad"><small>'+d+' • '+nums[i]+'</small><h3>'+E(r.title)+'</h3><p>'+E(K===0?r.note:'')+'</p>'+B('فتح الحصة',"openDay('"+d+"');"+(K===0?'edit':'files')+'('+i+')','cal','')+'</article>'});return out}
function cards(list){return '<div class="two">'+(list.map(x=>{let i=db.resources.indexOf(x);return '<article class="pad stack"><div><small>'+(x.sample?'نموذج قابل للتعديل • ':'')+E(x.portfolio?evidence[x.k]:grades[x.g])+' '+E(x.when||'')+'</small><h3>'+E(x.title)+'</h3></div><p>'+E((x.body||'').slice(0,135))+((x.body||'').length>135?'…':'')+'</p><div class="flex">'+(!x.portfolio&&x.k===8?B(x.done?'منجزة':'تحديد كمنجزة','db.resources['+i+'].done=!db.resources['+i+'].done;save()','check',x.done?'active':''):'')+B('عرض','viewItem('+i+')','book','active')+attachments(x,i)+B('تعديل','resourceForm('+i+')','edit','')+'</div></article>'}).join('')||'<article class="pad muted">لا توجد إضافات في هذا القسم بعد.</article>')+'</div>'}
function attachments(x,i){return (x.file?'<a download href="slides/'+x.file+'.pptx">تنزيل PPTX</a>':'')+(x.url?'<a href="'+E(x.url)+'" target="_blank" rel="noopener noreferrer">فتح الرابط</a>':'')+(x.key?B('تنزيل المرفق','getAttachment('+i+')','clip',''):'')}
async function getAttachment(i){let f=await fileStore('readonly',db.resources[i].key);if(!f)return alert('الملف غير متاح محليًا');let a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function area(id,t,v=''){return '<label>'+t+'<textarea rows="5" id="'+id+'">'+E(v)+'</textarea></label>'}
function resourceForm(i){let x=db.resources[i]||{portfolio:page===6,k:page===6?portfolioType:K,g:G,s:S,when:date};modal(i<0?'إضافة جديدة':'تعديل المحتوى','<label>القسم'+sel('kind',x.portfolio?evidence:categories,x.k)+'</label>'+(x.portfolio?'':'<div class="two"><label>الصف'+sel('rg',grades,x.g)+'</label><label>المادة'+sel('rs',sub,x.s)+'</label></div>')+field('rt','عنوان الدرس أو الشاهد',x.title)+field('rw','التاريخ أو موعد التسليم',x.when,'date')+field('ru','الوحدة والصفحة أو المرجع',x.unit)+area('rb',x.portfolio?'وصف الإنجاز وأثره':'المحتوى أو خطوات التحضير',x.body??(x.k===0?'الأهداف\n\nالتمهيد\n\nالوسائل\n\nاستراتيجية التدريس\n\nالتطبيق\n\nالتقويم\n\nالواجب':''))+(x.portfolio?'':area('ra','الإجابة النموذجية للمعلم',x.answer))+field('rl','رابط اختياري',x.url,'url')+'<label>مرفق محلي '+E(x.name)+'<input type="file" id="rf"></label>'+B('حفظ','storeResource('+i+',this)','','primary')+(i<0?'':B('حذف من القائمة','deleteResource('+i+')','','red')))}
function deleteResource(i){if(confirm('حذف هذا العنصر من القائمة؟')){db.resources.splice(i,1);save()}}
async function storeResource(i,btn){let x={...db.resources[i],portfolio:page===6,k:+get('kind'),title:get('rt'),body:get('rb'),when:get('rw'),unit:get('ru'),url:get('rl'),sample:false};if(!x.title||x.url&&!valid(x.url))return alert('تحقق من العنوان والرابط');let f=$('rf').files[0];if(f){btn.disabled=true;try{x.key=crypto.randomUUID();x.name=f.name;await fileStore('readwrite',x.key,f);delete x.file}catch{btn.disabled=false;return alert('تعذر حفظ الملف، يمكنك ربطه بعنوان إلكتروني.')}}if(!x.portfolio){x.answer=get('ra');x.g=G=+get('rg');x.s=S=+get('rs');K=x.k}else portfolioType=x.k;if(i<0)db.resources.push(x);else db.resources[i]=x;save()}
function detail(x,answers){return '<section><small>'+E(x.portfolio?evidence[x.k]:grades[x.g]+' • '+sub[x.s]+' • '+categories[x.k])+' '+E(x.when)+' '+E(x.unit)+'</small><h2>'+E(x.title)+'</h2><p>'+E(x.body)+'</p>'+(answers&&x.answer?'<h3>الإجابة النموذجية</h3><p>'+E(x.answer)+'</p>':'')+'<p>'+E(x.name||x.file||'')+' '+E(x.url)+'</p></section>'}
function viewItem(i){let x=db.resources[i];modal('عرض المحتوى',detail(x,false)+(x.answer?'<details><summary>إظهار الإجابة</summary><p>'+E(x.answer)+'</p></details>':'')+'<div class="flex">'+attachments(x,i)+B('طباعة','paper(detail(db.resources['+i+'],false))','file','')+(x.answer?B('طباعة مع الحل','paper(detail(db.resources['+i+'],true))','',''):'')+(!x.portfolio?B(x.proof?'إزالة من الإنجاز':'إضافة إلى الإنجاز','db.resources['+i+'].proof=!db.resources['+i+'].proof;save()','check','active'):'')+'</div>')}
function paper(html){let el=$('paper')||document.body.appendChild(document.createElement('div'));el.id='paper';el.innerHTML='<p>'+E(db.profile.school)+' • '+E(db.profile.name)+' • '+E(db.profile.term)+'</p>'+html;window.print()}
function portfolio(){let p=db.profile,a=db.resources.filter(x=>x.portfolio||x.proof);return '<div class="strip line"><div><h2>'+E(p.name)+'</h2><p>'+E(p.school)+' • '+E(p.term)+'</p><p>'+E(p.bio)+'</p></div>'+B('تعديل بياناتي','profileForm()','edit','')+'</div><div class="line"><h2>الشواهد والإنجازات • '+a.length+'</h2>'+B('إضافة شاهد','resourceForm(-1)','plus','primary')+'</div><p class="muted">يمكنك كذلك فتح أي مورد من المواد وإضافته إلى ملف الإنجاز. تشمل الطباعة وصف الشواهد ومراجع المرفقات.</p><div class="flex">'+evidence.map((t,i)=>B(t,'portfolioType='+i+';resourceForm(-1)','plus','')).join('')+'</div>'+cards(a)+'<h2>المهام الإدارية المنجزة</h2><article class="pad">'+finished()+'</article>'}
function finished(){return db.tasks.filter(x=>x.done).map(x=>'<p>✓ '+E(x.t)+'</p>').join('')||'لا توجد مهام إدارية منجزة بعد.'}
function printPortfolio(){paper('<h1>ملف إنجاز المعلم</h1><p>'+E(db.profile.bio)+'</p><h2>المهام الإدارية المنجزة</h2>'+finished()+db.resources.filter(x=>x.portfolio||x.proof).map(x=>detail(x,false)).join(''))}
function profileForm(){let p=db.profile;modal('بيانات المعلم',field('pn','الاسم',p.name)+field('ps','المدرسة',p.school)+field('pt','الفصل والعام الدراسي',p.term)+area('pb','النبذة والأهداف',p.bio)+B('حفظ',"db.profile={name:get('pn'),school:get('ps'),term:get('pt'),bio:get('pb')};save()","","primary"))}
const sheets=[
['الحضور والغياب والتأخر',...nums],['المتابعة اليومية','المشاركة','الواجب','التطبيق','السلوك','ملاحظات'],['رصد الدرجات','أعمال السنة','العملي','النهائي','المجموع'],['الواجبات','عنوان الواجب','التسليم','الدرجة','ملاحظات'],['أوراق العمل','الورقة','الإنجاز','الدرجة'],['المشاركة الصفية','النشاط','الدرجة','ملاحظات'],['المهارات العملية','المهارة','الإتقان','الدعم المطلوب'],['المشاريع','المشروع','التسليم','الدرجة','التغذية الراجعة'],['الاختبارات القصيرة','الاختبار','الدرجة','الدرجة العظمى'],['الاختبارات المركزية','المادة','الحضور','النتيجة','المتابعة'],['الاختبارات النهائية','التحريري','العملي','ملاحظات'],['تحليل النتائج','المهارة','نقطة القوة','الفجوة','الإجراء'],['الخطة العلاجية','المهارة','الإجراء','قبل','بعد'],['الإثراء والمتفوقون','التميز','النشاط','الأثر'],['السلوك والمواظبة','الموقف','الإجراء','المتابعة'],['التواصل مع ولي الأمر','القناة','السبب','نتيجة التواصل'],['استلام الكتب','اسم الكتاب','الاستلام','ملاحظات'],['عهدة المعمل','الجهاز','الحالة','التسليم','الإرجاع'],['إنجاز المنصة','الدرس','الواجب','الاختبار','المتابعة'],['كشف مخصص','البيان','ملاحظات']]
const sheetKey=()=>JSON.stringify([G,S,sectionName,reportDate,reportType]), rosterKey=()=>G+'-'+sectionName
function reportData(){let saved=db.reports[sheetKey()],rows=(db.days[reportDate]?.rows||[]),a=nums.map((_,i)=>{const r=rows[i];return r?.g===G&&r.sec===sectionName&&r.s===S?r.att:[]}),names=[...new Set([...(saved?.names||[]),...a.flat().map(x=>x.name),...(db.rosters[rosterKey()]||[])])],cols=saved?.cols||sheets[reportType].slice(1),values=names.map(n=>{let j=saved?.names.indexOf(n)??-1;return reportType===0?a.map(l=>['—','حاضر','غائب','متأخر','بعذر'][l.find(x=>x.name===n)?.state||0]):j<0?cols.map(()=>''):saved.values[j]});return {names,cols,values}}
function reportView(){let {names,cols,values}=reportData();return '<article class="pad stack">'+pickers()+'<div class="flex"><label>الشعبة<input value="'+E(sectionName)+'" onchange="sectionName=this.value.trim();render()"></label><label>التاريخ<input type="date" value="'+reportDate+'" onchange="if(this.value){reportDate=this.value;render()}"></label><label>نوع الكشف'+sel('type',sheets.map(x=>x[0]),reportType,'reportType=+this.value;render()')+'</label></div><div class="flex">'+B('قائمة الطلاب','rosterForm()','users','')+B('تصدير CSV','csvReport()','file','')+(reportType===sheets.length-1?B('تعديل الأعمدة','customCols()','edit',''):'')+'</div></article><article class="pad stack"><div class="line"><h2>'+sheets[reportType][0]+' • '+names.length+' طالب</h2>'+(reportType?B('حفظ الكشف','saveSheet()','check','primary'):B('تسجيل الحضور','openDay(reportDate);go(0)','cal','primary'))+'</div><small>'+(reportType?'تُحفظ التعديلات عند مغادرة الخانة. لكل تاريخ كشف مستقل.':'يُقرأ الحضور من حصص التاريخ المحدد. تعني الشرطة عدم وجود تسجيل.')+'</small>'+(names.length?'<div class="scroll"><table><thead><tr>'+['الطالب',...cols].map(t=>'<th>'+E(t)+'</th>').join('')+'</tr></thead><tbody>'+names.map((n,i)=>'<tr><td>'+E(n)+'</td>'+cols.map((c,j)=>'<td>'+(!reportType?E(values[i][j]):'<input aria-label="'+E(n+' '+c)+'" id="v'+i+'_'+j+'" value="'+E(values[i][j])+'" '+(reportType===2&&j===3?'readonly':'onchange="persistSheet()" '+(reportType===2?'type="number" step="any" min="0"':''))+'>')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p>اختر الشعبة أو أضف أسماء الطلاب من «قائمة الطلاب».</p>')+'<small id="saved"></small></article>'}
function rosterForm(){modal('قائمة '+grades[G]+' '+sectionName,area('roster','اسم واحد في كل سطر',(db.rosters[rosterKey()]||[]).join('\n'))+'<small>ترتبط القائمة بالحضور. تبقى الأسماء المسجلة في الكشوف المحفوظة سابقًا.</small>'+B('حفظ القائمة','saveRoster()','','primary'))}
function saveRoster(){let a=get('roster').split('\n').map(x=>x.trim()).filter(Boolean);if(a.length!==new Set(a).size)return alert('ميّز الأسماء المكررة بإضافة رمز لكل طالب');db.rosters[rosterKey()]=a;save()}
function customCols(){modal('أعمدة الكشف المخصص',area('columns','عنوان واحد في كل سطر',reportData().cols.join('\n'))+B('حفظ الأعمدة','changeCols()','','primary'))}
function changeCols(){let a=reportData(),cols=get('columns').split('\n').map(x=>x.trim()).filter(Boolean);if(!cols.length)return;if(cols.length<a.cols.length&&!confirm('سيتم حذف الأعمدة الزائدة وبياناتها، هل تريد المتابعة؟'))return;db.reports[sheetKey()]={names:a.names,cols,values:a.values.map(row=>cols.map((c,j)=>row[j]||''))};save()}
function persistSheet(){if(!reportType)return;let a=reportData();a.values=a.names.map((n,i)=>{let row=a.cols.map((c,j)=>get('v'+i+'_'+j));if(reportType===2){row[3]=row.slice(0,3).some(Boolean)?String(Math.round(row.slice(0,3).reduce((s,v)=>s+Number(v),0)*100)/100):'';$('v'+i+'_3').value=row[3]}return row});db.reports[sheetKey()]=a;try{persistLocal();$('saved').textContent='تم حفظ الكشف على هذا الجهاز'}catch{alert('تعذر حفظ الكشف')}}
function saveSheet(){persistSheet()}
function matrix(){persistSheet();let a=reportData();return [['الطالب',...a.cols],...a.names.map((n,i)=>[n,...a.values[i]])]}
function sheetTitle(){return sheets[reportType][0]+' • '+labelSubject()+' • '+sectionName+' • '+reportDate}
function printReport(){paper('<h2>'+E(sheetTitle())+'</h2><table>'+matrix().map(row=>'<tr>'+row.map(v=>'<td>'+E(v)+'</td>').join('')+'</tr>').join('')+'</table>')}
function csvReport(){let data=matrix().map(row=>row.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+data],{type:'text/csv;charset=utf-8'}));a.download=sheetTitle()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
db.circulars??=[]
if(!db.links[1])db.links[1]='https://kushoof.com/'
let prepIndex=0,cTab=0
function extraBar(){return '<div class="controls"><div class="flex">'+B('تحضير تلقائي','go(9)','book',page===9?'primary':'active')+B('التعاميم • '+db.circulars.filter(c=>!c.done).length,'go(8)','file',page===8?'primary':'')+'</div><small>حفظ محلي فقط • استخدم بيانات تجريبية</small></div>'}
function persistLocal(){localStorage.setItem('daftar-open-v1',JSON.stringify(db))}
function fileStore(mode,key,file){return localFile(mode,key,file)}














































const extraLessons=[
['صيانة الأجهزة','يفرّق الطالب بين عطل الطاقة وعطل إشارة الشاشة.','هل يضيء مؤشر الشاشة؟','قارن حالتين. شاشة مطفأة تمامًا وشاشة تعرض لا توجد إشارة. اقترح فحصًا خارجيًا لكل حالة دون فتح الجهاز.','حدّد مصدر الإدخال المناسب لكابل HDMI.','ارسم مخطط تشخيص مبسطًا للشاشة.','ما الذي تفحصه عند ظهور لا توجد إشارة؟','مصدر الإدخال واتصال كابل العرض وحالة الحاسب.'],
['التخزين السحابي','يقارن الطالب بين التخزين المحلي والسحابي ويحدد صلاحيات المشاركة.','كيف تفتح ملفًا على جهازين؟','ارسم مسار ملف من الجهاز إلى السحابة. قارن المشاركة للقراءة والمشاركة للتعديل.','كيف تمنع تعديل الملف مع السماح بعرضه؟','أنشئ جدولًا يوضح ميزتين وقيدين للتخزين السحابي.','ما أثر غياب الاتصال؟','قد يتعذر الوصول إلى ملف لم تتم مزامنته محليًا.'],
['بايثون','يكتب الطالب برنامجًا يستقبل عددين ويحسب مجموعهما.','ما الفرق بين 2 + 3 ودمج النصين «2» و«3»؟','جرّب a = int(input()) ثم b = int(input()) ثم print(a+b) في أسطر منفصلة.','اختبر 4 و6 وفسّر الناتج.','عدّل البرنامج لحساب المتوسط واختبره بقيمتين.','لماذا نستخدم int؟','لتحويل النص العددي إلى عدد صحيح.'],
['جدار الحماية','يشرح الطالب دور جدار الحماية في تنظيم اتصال التطبيقات.','هل تحتاج الآلة الحاسبة اتصالًا واردًا من الإنترنت؟','صنّف بطاقات اتصال افتراضية حسب قاعدة تسمح لمتصفح بالاتصال وتمنع الاتصالات الواردة غير المطلوبة.','علّل قرارك في مثال واحد.','ارسم مخططًا يوضح اتصالًا مسموحًا وآخر محجوبًا.','هل يغني جدار الحماية عن التحديثات؟','لا، فلكل منهما دور مختلف.'],
['اختبار التطبيق','يختبر الطالب تطبيقًا باستخدام حالات صحيحة وفارغة.','ماذا لو ضغط المستخدم الزر دون إدخال قيمة؟','أنشئ جدولًا للقيمة المتوقعة والناتج الفعلي وجرّب ثلاث حالات.','صف حالة أخفق فيها التطبيق.','وثّق تعديلًا وأعد الاختبار.','كيف تثبت نجاح الإصلاح؟','بتكرار الاختبار ومقارنة الناتج بالمتوقع.'],
['الصيغ والدوال','يستخدم الطالب صيغ الجمع والمتوسط.','هل المتوسط هو نفسه المجموع؟','أدخل 6 و10 في A1 وA2 ثم قارن SUM وAVERAGE.','توقع النتيجة عند تغيير 10 إلى 14.','احسب متوسط درجات ثلاث مهام.','ما متوسط 6 و10؟','8'],
['تنسيق الجداول','ينسّق الطالب عنوان الجدول ويضبط تنسيق الأعداد.','أي جدول أسهل قراءة؟','غيّر تظليل الرأس وعرض العمود وتنسيق النسبة المئوية.','اعرض 0.5 كنسبة.','صمم جدولًا واضحًا بثلاثة أعمدة.','ما النسبة المقابلة لـ 0.5؟','50٪']]
// جرّب العنوان الأكثر تحديدًا قبل الأسماء العامة مثل إكسل.
function findLesson(title) {
  const lessons = [...sets, ...extraLessons]
  const match = lessons
    .filter(([name]) => title.includes(name))
    .sort((a, b) => b[0].length - a[0].length)[0]
  if (match) return match
  if (/App Inventor/i.test(title)) return sets[3]
  if (title.includes('إكسل')) return sets[0]
}

function lessonParts(r){
 const title = r.title.trim()
 const m = findLesson(title)
 let [t,obj,warm,act,test,hw,q,ans]=m||[title,'يشرح الطالب مفهوم «'+title+'» ويطبقه في مثال من الكتاب.','أين يظهر «'+title+'» في استخدامنا اليومي للتقنية؟','اعرض مثالًا من درس «'+title+'»، ثم ينفذ الطلاب الخطوات في أزواج ويسجلون النتيجة.','اطلب من الطالب تطبيق المثال مستقلًا وتفسير النتيجة.','وثّق خطوات تطبيق «'+title+'» مع مثال جديد.','ما الخطوة الأهم في التطبيق؟ ولماذا؟','تُقبل إجابة تحدد خطوة صحيحة وتبرر أثرها في النتيجة.']
 return {title,obj,warm,act,test,hw,q,ans,custom:!!m,topic:m?.[0]}
}
function outline(r){
 const {title,obj,warm,act,test,hw,q}=lessonParts(r)
 return ['موضوع الدرس • '+title,'هدف التعلّم\n'+obj,'التمهيد • 5 دقائق\n'+warm,'الوسائل\nالحاسب وجهاز العرض والكتاب الإلكتروني','التعلّم التعاوني • 20 دقيقة\n'+act,'التطبيق الفردي • 10 دقائق\n'+test,'مراعاة الفروق • 5 دقائق\nللدعم، قدّم الخطوة الأولى. للإثراء، اطلب مثالًا آخر مع تفسير النتيجة.','التقويم الختامي • 5 دقائق\n'+q,'الواجب\n'+hw].join('\n\n')
}
// ملاحظات للمعلم وحده. لا تدخل في نص التحضير أو ورقة الطالب.
const teachingNotes = new Map([
  ['إدخال البيانات في إكسل', [
    'كتب طالب 20 في خانة المجموع. كيف تعرف أنه استخدم صيغة؟',
    'غيّر القيمة الثانية من 8 إلى 10. إذا بقي المجموع 20 فاطلب منه فحص شريط الصيغة.']],
  ['تنسيق الجداول', [
    'ظهرت النسبة 5000٪ بدل 50٪. من أين جاء الصفران؟',
    'قارن بين إدخال 50 وإدخال 0.5 قبل تطبيق تنسيق النسبة. اطلب من الطالب تفسير الفرق.']],
  ['الصيغ والدوال', [
    'متوسط 6 و10 يساوي 8. هل يتغيّر لو أضفنا خلية فارغة؟',
    'جرّب الدالة AVERAGE على الخلايا الثلاث، ثم اكتب صفرًا في الخلية الفارغة. ينخفض المتوسط إلى نحو 5.33 لأن الصفر قيمة محسوبة.']],
  ['بايثون', [
    'أدخل طالب 4 و6 فظهر 46. قبل أن تعدّل الكود، اسأله عن نوع المدخلات.',
    'قارن جمع نصّين بجمع عددين بعد التحويل باستخدام int. أعد التجربة مع 9 و1 واطلب منه توقّع الناتجين قبل التشغيل.']],
  ['صيانة الأجهزة', [
    'الشاشة تعرض «لا توجد إشارة». هل نبدأ بتغيير الشاشة؟',
    'اطلب من الطالب أن يشرح كيف ظهرت الرسالة أصلًا. راجعوا مصدر الإدخال المختار قبل افتراض وجود عطل في الشاشة.']],
  ['التخزين السحابي', [
    'زميلك يحتاج أن يقرأ التقرير فقط. أي صلاحية تعطيه؟',
    'اختر العرض فقط. ثم غيّر المهمة واطلب منه كتابة ملاحظة على التقرير. ناقش متى تكفي صلاحية التعليق.']],
  ['جدار الحماية', [
    'لم تفتح صفحة واحدة، فهل يكفي ذلك للحكم بأن جدار الحماية منعها؟',
    'اطلب تفسيرين بديلين، مثل خطأ العنوان أو تعطل الموقع. استخدم مثالًا ورقيًا واترك إعدادات الأجهزة كما هي.']],
  ['التقنية والمجتمع', [
    'عند طالبين اتصال بالإنترنت، لكن أحدهما يتشارك جهازًا مع إخوته. هل فرصتهما في حضور الدرس واحدة؟',
    'اطلب بديلًا يراعي وقت توفر الجهاز، ثم اسأل كيف سيتلقى الطالب ملاحظات على عمله.']],
  ['تصميم تطبيق باستخدام MIT App Inventor', [
    'الزر ظاهر، لكن النص لا يتغير عند الضغط. أين تبحث أولًا؟',
    'افتح محرر اللبنات. طابق اسم الزر مع الحدث، وتأكد أن تغيير النص داخل حدث الضغط.']],
  ['اختبار التطبيق', [
    'نجح التطبيق مع اسم عادي. ماذا يحدث إذا كتب المستخدم مسافات فقط؟',
    'اتفقوا على النتيجة المتوقعة أولًا، ثم قارنوا بين حقل فارغ وحقل فيه مسافات واسم صحيح.']]
])

function teacherCard(row) {
  const note = teachingNotes.get(lessonParts(row).topic)
  if (!note) return ''
  const [question, hint] = note
  return '<aside class="teacher-card"><strong>سؤال للحصة</strong><p>' + E(question) +
    '</p><details><summary>كيف أتابع النقاش؟</summary><p>' + E(hint) +
    '</p></details></aside>'
}

function prepPage(){let r=day.rows[prepIndex];return '<div class="hub"><div class="line"><h1>تحضير الدروس التلقائي</h1>'+B('تحضير اليوم كاملًا','prepareAll()','check','primary')+'</div><article class="pad stack"><div class="flex"><label>تاريخ الجدول<input type="date" value="'+date+'" onchange="openDay(this.value)"></label><label>الحصة'+sel('which',day.rows.map((r,i)=>nums[i]+' • '+grades[r.g]+' '+r.sec),prepIndex,'prepIndex=+this.value;render()')+'</label></div><div class="line"><h2>'+E(r.title||'اختر عنوان الدرس')+'</h2>'+B('تعديل الحصة','edit(prepIndex)','edit','')+'</div><p class="muted">'+(day.demo?'هذا جدول نموذجي. راجع الحصص قبل الاعتماد. ':'')+'تُنشأ المسودات من عناوين الدروس وقوالب مدتها 45 دقيقة. راجع المحتوى قبل اعتماده أو نقله.</p>'+teacherCard(r)+area('planText','مسودة التحضير',r.note||(r.title?outline(r):''))+(r.title&&!lessonParts(r).custom?'<small>قالب عام. أضف مثالًا وسؤالًا يناسبان الدرس قبل الاعتماد.</small>':'')+'<div class="flex"><a href="https://schools.madrasati.sa/" target="_blank" rel="noopener">مدرستي</a>'+B('اعتماد وحفظ في المواد','approvePlan()','check','primary')+B('توليد من العنوان',"if(confirm('إعادة إنشاء المسودة؟'))$('planText').value=outline(day.rows[prepIndex])",'book','')+B('طباعة',"paper('<h2>'+E(day.rows[prepIndex].title)+'</h2><p>'+E(get(\'planText\'))+'</p>')".replaceAll('"','&quot;'),'file','')+'</div></article><article class="pad stack"><h2>ماذا أقدّم في الحصة التالية؟</h2><p>أدخل حصيلة التقويم الختامي. لا حاجة لأسماء الطلاب.</p><div class="two"><label>عدد المشاركين<input type="number" min="1" id="total"></label><label>عدد المتقنين<input type="number" min="0" id="passed"></label></div><button class="primary" onclick="suggestNext()">اقترح نشاطًا</button><output id="advice" aria-live="polite" style="white-space:pre-line"></output></article><article class="pad stack"><h2>التحضير عند فتح الجدول</h2><p>أنشئ تلقائيًا مسودة لأي حصة بلا ملاحظات عند فتح جدول معتمد. تبقى حالة الحصة كما هي إلى أن تعتمد التحضير.</p>'+B(db.auto?'إيقاف التحضير التلقائي':'تشغيل التحضير التلقائي','db.auto=!db.auto;save();openDay(date)','settings','active')+'</article></div>'}
function makeDrafts(){let n=0;for(let r of day.rows)if(!r.note&&r.title&&r.status!==2){r.note=outline(r);n++}return n}
function prepareAll(){
 if($('planText') && $('planText').value!==(day.rows[prepIndex].note||(day.rows[prepIndex].title?outline(day.rows[prepIndex]):''))){
   return alert('اعتمد التعديلات الحالية قبل تحضير بقية الحصص.')
 }
 let n=makeDrafts();if(n&&!save(true))return;alert(n?'تم تجهيز '+n+' مسودات. اختر الحصة لمراجعتها.':'لا توجد حصص جديدة بلا تحضير.')}
function approvePlan(){let r=day.rows[prepIndex];if(!get('planText')||!r.title)return alert('أدخل الدرس والتحضير');r.note=get('planText');if(r.status!==2)r.status=1;let id=JSON.stringify([date,prepIndex,r.g,r.s,r.sec,r.title]),x=db.resources.find(x=>x.planId===id);if(!x){x={planId:id};db.resources.push(x)}Object.assign(x,{g:r.g,s:r.s,k:0,title:r.title,body:r.note,when:date,unit:'الشعبة '+r.sec});if(save(true))alert('تم حفظ التحضير في الحصة وموارد المادة')}
function circularPage(){let items=db.circulars.filter(c=>c.cat===cTab).sort((a,b)=>b.when.localeCompare(a.when))
return '<div class="hub"><div class="line"><h1>تعاميم تعليم الأحساء</h1>'+B('إضافة تعميم','cForm(-1)','plus','primary')+'</div><div class="strip stack"><div class="flex">'+['قسم الحاسب','التعاميم العامة'].map((t,i)=>B(t,'cTab='+i+';render()','',i===cTab?'primary':'')).join('')+'</div><p>أرشيفك الخاص للتعاميم الواردة. أرفق أصل التعميم ورقمه للتحقق منه. لا تُستورد الأخبار تلقائيًا كتعاميم.</p><div class="flex"><a target="_blank" rel="noopener" href="https://sites.moe.gov.sa/Ahsaa/">إدارة تعليم الأحساء</a><a target="_blank" rel="noopener" href="https://sites.moe.gov.sa/Ahsaa/contact-us/">التواصل مع الإدارة</a></div></div><input placeholder="بحث بالرقم أو الموضوع أو الجهة" oninput="searchCircular(this.value)" aria-label="بحث في التعاميم">'+(items.map(c=>{let i=db.circulars.indexOf(c);return '<article class="pad stack circular"><div class="line"><small>'+E(c.source)+' • '+E(c.when)+' • '+E(c.num)+'</small><b class="'+(c.done?'green':c.due&&c.due<today()?'red':'')+'">'+(c.done?'تم التنفيذ':c.due?'المهلة '+E(c.due):'قيد المتابعة')+'</b></div><h2>'+E(c.title)+'</h2><p>'+E(c.body)+'</p><div class="flex">'+B(c.done?'إعادة فتح':'تم التنفيذ','toggleC('+i+')','check','active')+B('تعديل','cForm('+i+')','edit','')+(c.url?'<a target="_blank" rel="noopener" href="'+E(c.url)+'">المصدر</a>':'')+(c.key?B('المرفق','downloadC('+i+')','clip',''):'')+'</div></article>'}).join('')||'<article class="pad">لا توجد تعاميم محفوظة هنا حتى الآن.</article>')+'</div>'}
function searchCircular(q){document.querySelectorAll('.circular').forEach(el=>el.hidden=!el.textContent.includes(q.trim()))}
function cForm(i){let c=db.circulars[i]||{cat:cTab,when:today(),source:'إدارة تعليم الأحساء'};modal('بيانات التعميم','<label>التصنيف'+sel('cc',['قسم الحاسب','عام'],c.cat)+'</label>'+field('ct','الموضوع',c.title)+field('cs','الجهة المرسلة',c.source)+field('cn','رقم التعميم',c.num)+field('cw','تاريخ التعميم',c.when,'date')+field('cd','آخر موعد',c.due,'date')+area('cb','المطلوب تنفيذه',c.body)+field('cl','رابط المصدر',c.url,'url')+'<label>أصل التعميم<input type="file" id="cf"></label><small>يُضاف إلى مهام الإدارة عند الحفظ.</small>'+B('حفظ','saveC('+i+',this)','','primary'))}
async function saveC(i,b){let c={id:crypto.randomUUID(),done:false,...db.circulars[i],cat:+get('cc'),title:get('ct'),source:get('cs'),num:get('cn'),when:get('cw'),due:get('cd'),body:get('cb'),url:get('cl')};if(!c.title||c.url&&!valid(c.url))return alert('راجع الموضوع والرابط');let f=$('cf').files[0];if(f){b.disabled=true;c.name=f.name;c.key=crypto.randomUUID();try{await fileStore('readwrite',c.key,f)}catch{b.disabled=false;return alert('تعذّر حفظ المرفق')}}if(i<0)db.circulars.push(c);else db.circulars[i]=c;cTab=c.cat;let task=db.tasks.find(t=>t.cid===c.id);if(!task){task={cid:c.id};db.tasks.push(task)}Object.assign(task,{t:'تعميم • '+c.title+' '+c.due,done:c.done});save()}
function toggleC(i){let c=db.circulars[i];c.done=!c.done;let t=db.tasks.find(t=>t.cid===c.id);if(t)t.done=c.done;save()}
async function downloadC(i){let c=db.circulars[i],f=await fileStore('readonly',c.key);if(!f)return alert('المرفق غير متاح');let a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=c.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
openDay(date)

function suggestNext(){
  const total=$('total').valueAsNumber, passed=$('passed').valueAsNumber
  const out=$('advice'), lesson=day.rows[prepIndex]
  if(!lesson.title.trim()){out.textContent='حدّد عنوان الحصة أولًا.';return}
  if(!Number.isSafeInteger(total)||!Number.isSafeInteger(passed)||total<1||passed<0||passed>total){
    out.textContent='راجع الأعداد. أدخل عددًا صحيحًا موجبًا للمشاركين، وعدد المتقنين من صفر إلى عدد المشاركين.'
    return
  }
  const rate=passed/total
  const {act,test,q}=lessonParts(lesson)

  const step=rate<0.6?
    'إعادة شرح • ١٠ دقائق\nاعرض مثالًا محلولًا بصوت مسموع، ثم نفّذ مع الطلاب النشاط الآتي. '+test:
    rate<0.8?'تدريب ثنائي • ٨ دقائق\nيتبادل الطالبان دوري المنفّذ والمراجع. '+act:
    'إثراء • ٥ دقائق\nغيّر أحد شروط النشاط، واطلب توقّع النتيجة وتبريرها. '+test
  out.textContent=lesson.title+' • نسبة الإتقان '+(100*rate).toFixed(1)+'٪\n'+step+'\nتحقّق فردي في الختام • '+q
}
