import vm from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const data={},fields={total:{valueAsNumber:10},passed:{},advice:{}}
function load(){
 const ctx=vm.createContext({localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v},structuredClone,crypto,scrollTo(){},document:{getElementById:id=>fields[id]},head:{},main:{},box:{close(){}}})
 const run=js=>vm.runInContext(js,ctx)
 run(fs.readFileSync('app.js','utf8'))
 return run
}
const run=load()
for(let i=0;i<10;i++)assert(run('go('+i+');main.innerHTML.length')>100)
assert.equal(run('makeDrafts()'),7)
assert.equal(run('makeDrafts()'),0)
run('save(true)')
assert(load()('day.rows.every(r=>r.note.includes("التمهيد"))'))
for(const [value,expected] of [[NaN,'راجع'],[-1,'راجع'],[2.5,'راجع'],[11,'راجع'],[5,'إعادة شرح'],[6,'تدريب ثنائي'],[8,'إثراء'],[10,'إثراء']]){
 fields.passed.valueAsNumber=value
 run('suggestNext()')
 assert(fields.advice.textContent.includes(expected))
}
console.log('Views, drafting, persistence and formative feedback passed')

run('globalThis.alert=msg=>globalThis.lastMessage=msg;globalThis.confirm=()=>true')
for(const [id,value] of Object.entries({g:'0',sec:'أ',s:'0',time:'07:10',titleInput:'صيانة الأجهزة',st:'1',note:run('day.rows[0].note')}))fields[id]={value}
run('day.rows[0].status=1;confirm=()=>false;saveRow(0,false)')
assert.notEqual(run('day.rows[0].title'),'صيانة الأجهزة')
run('confirm=()=>true;saveRow(0,false)')
assert.equal(run('day.rows[0].note'),'')
assert.equal(run('day.rows[0].status'),0)
assert.equal(run('makeDrafts()'),1)
assert.match(run('day.rows[0].note'),/HDMI/)
assert.equal(run('db.courses.flat().filter(x=>lessonParts({title:x.t}).custom).length'),10)
assert.equal(run('lessonParts({title:"موضوع جديد"}).custom'),false)
fields.planText={value:'اختبار الحفظ'}
run('prepareAll()')
assert.match(run('lastMessage'),/التعديلات/)
run('approvePlan();approvePlan()')
assert.equal(run('db.resources.filter(x=>x.planId).length'),1)
assert.equal(load()('day.rows[0].note'),'اختبار الحفظ')
run('openDay("2028-02-28");openDay(shift(1))')
assert.equal(run('date'),'2028-02-29')
run('day.rows[0].status=2;day.rows[1].title=""')
assert.equal(run('makeDrafts()'),5)
run('day.rows[2].title="<script>alert(1)</script>";prepIndex=2;go(9)')
assert(!run('main.innerHTML.includes("<script>")'))
run('localStorage.setItem=()=>{throw Error("quota")};approvePlan()')
assert.match(run('lastMessage'),/تعذّر الحفظ/)
for(const total of [0,NaN,-1,1.5,Infinity]){
 fields.total.valueAsNumber=total
 run('suggestNext()')
 assert.match(fields.advice.textContent,/راجع/)
}
for(const url of ['javascript:alert(1)','data:text/html,test','file:///tmp/test','bad URL'])assert(!run('valid('+JSON.stringify(url)+')'))
console.log('Change/cancel, lesson coverage, unsaved edits, deduplication, leap day, completed lessons, escaping, quota, counts and links passed')

const verify=load()
verify('globalThis.alert=m=>globalThis.warning=m;globalThis.warning="";G=0;S=0;sectionName="أ";reportDate="2032-03-01";reportType=0;db.rosters[rosterKey()]=["طالب تجريبي"]')
assert.equal(verify('reportData().values[0].length'),7,'Expected seven attendance slots without a saved day')
assert.equal(verify('reportData().values[0].every(x=>x==="—")'),true)
fields.names={value:"تجربة\n تجربة "}
fields.count={}
verify('box.showModal=()=>{};saveRoll(0)')
assert.match(verify('warning'),/مكررة/)
assert.equal(verify('students.length'),0)
fields.names.value="تجربة أ\nتجربة ب"
verify('saveRoll(0)')
assert.equal(verify('students.length'),2)
verify('warning=""')
fields.names.value="تجربة أ"
verify('saveRoll(0)')
assert.match(verify('warning'),/مكررة/)
assert.equal(verify('day.rows[0].att.length'),2)
console.log('Attendance columns and duplicate-name checks passed')

assert.equal(verify('db.courses.flat().filter(x=>teacherCard({title:x.t})).length'),10)
assert.match(verify('teacherCard({title:"الصيغ والدوال في إكسل"})'),/AVERAGE/)
assert.equal(verify('teacherCard({title:"موضوع آخر"})'),'')
assert.equal(verify('outline({title:"بايثون"}).includes("كيف أتابع النقاش")'),false)
assert.match(verify('go(9);main.innerHTML'),/سؤال للحصة/)
console.log('Teacher prompts and lesson matching passed')
