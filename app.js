const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const paths={
 calc:'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2 M8 7h8 M8 12h.1 M12 12h.1 M16 12h.1 M8 17h.1 M12 17h.1 M16 17h.1',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 history:'M3 11a9 9 0 1 1 2 7 M3 4v7h6 M12 7v6l3 2',
 wind:'M3 8h10a3 3 0 1 0-3-3 M2 12h17a2.5 2.5 0 1 0-2.5-2.5 M5 16h8a2.5 2.5 0 1 1-2.5 2.5',
 pause:'M8 5v14 M16 5v14',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 5 2.2Q12 12.5 12 14 M12 17h.1',
 plus:'M12 5v14M5 12h14',reset:'M3 11a9 9 0 1 1 2 7 M3 4v7h7',save:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1',
 trash:'M3 6h18 M9 6V3h6v3 M5 6l1 14q0 1 1 1h10q1 0 1-1l1-14 M10 10v7 M14 10v7',
 close:'M6 6l12 12 M6 18 18 6',down:'M6 9l6 6 6-6'
}
function icon(key,w=19){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'}
$$('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)))
$('#logo').innerHTML=Array.from({length:16},(_,i)=>'<ellipse cx="32" cy="15" rx="4.9" ry="14" fill="'+(i%2?'#f7bb14':'#eaa023')+'" transform="rotate('+i*22.5+' 32 32)"/>').join('')+'<circle cx="32" cy="32" r="13" fill="#513821"/>'
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('gm.'+key))??fallback}catch{return fallback}}
function write(key,val){try{localStorage.setItem('gm.'+key,JSON.stringify(val));return true}catch{return false}}
translatePage(read('language','vi'))
let still=read('still',matchMedia('(prefers-reduced-motion:reduce)').matches)
function setMotion(){
 document.body.classList.toggle('still',still)
 $('#motion').title=still?tr('Bật chuyển động'):tr('Tắt chuyển động')
 $('#motion').setAttribute('aria-label',$('#motion').title)
 $('#motion').innerHTML=icon(still?'pause':'wind')
}
setMotion()
$('#motion').onclick=()=>{still=!still;setMotion();write('still',still);notify(still?tr('Đã tắt chuyển động'):tr('Đã bật chuyển động'))}
for(let i=0;i<28;i++){
 const p=document.createElement('i'),s=2+Math.random()*3
 p.style.cssText='width:'+s+'px;height:'+s+'px;left:'+Math.random()*99+'%;top:'+Math.random()*110+'%;animation-delay:-'+Math.random()*8+'s'
 $('#air').append(p)
}
let timer
function notify(t){$('#toast').textContent=t;$('#toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('visible'),2700)}
function dialog(title,text,action,label=tr('Đồng ý')){
 $('#heading').textContent=title;$('#message').textContent=text;$('#confirm').hidden=!action;$('#confirm').textContent=label
 $('#confirm').onclick=()=>{$('#modal').close();action?.()}
 $('#modal').showModal()
}
$('#close').onclick=()=>$('#modal').close()
$('#modal').onclick=e=>{if(e.target===$('#modal')&&e.target.getBoundingClientRect().left>e.clientX)$('#modal').close()}
$('#help').onclick=()=>dialog(tr('Cách tính điểm'),tr(`Nhập điểm hệ 10 hoặc kéo hoa vào ô hệ 4. Chạm trực tiếp vào ô để chọn mọi mức điểm, kể cả F. Nhấn Esc để bỏ chọn hoa.

GPA học kỳ và trung bình hệ 10 tính theo tín chỉ. Môn chưa có điểm được bỏ qua, F vẫn tính. Để xem trung bình hệ 10, nhập điểm gốc cho mọi môn đã chấm.

Lưu từng kỳ theo năm học rồi chọn “Kỳ tiếp theo”. GPA tích lũy dùng các kỳ đã lưu trước đó và số liệu nhập tay trước kỳ đầu tiên. Đặt tên môn giống nhau để nhận diện môn học lại. Điểm nhập gộp từ trước không thể tách theo môn.

Trong “Điểm môn học”, nhập trọng số và các điểm đã biết để dự tính điểm còn thiếu. Các mục tiêu được tính trước khi làm tròn. Bạn có thể chỉnh ngưỡng và cách tính học lại trong “Quy đổi & xếp loại”.`),()=>{},tr('Đã hiểu'))

const G=GradeMath
const {grades}=G
const letter=n=>grades.find(a=>a[0]===n)?.[1]||'—'
const format=n=>n==null?'—':G.round(n).toFixed(2)
const clone=value=>JSON.parse(JSON.stringify(value))
const today=new Date()
const year=today.getFullYear()-(today.getMonth()<7?1:0)
const sampleRows=[['Lập trình web',3,null],['Cơ sở dữ liệu',3,3.5,8.3],['Tiếng Anh',2,4,9],['Xác suất thống kê',2,3,7.5]]
// A fifth field marks sample names until the user edits or saves them.
const example=()=>({year,semester:0,past:'3.40',credits:'40',sample:true,
 rows:sampleRows.map(([name,c,s,ten])=>[name,c,s,ten??null,true])})
const empty=(year,semester)=>({year,semester,past:'',credits:'',rows:[['',3,null]]})
let data=read('draft',example()),records=read('history',[]),chosen=null,drag=null,stats
let rules=read('rules',G.defaults)
if(!G.validRules(rules)) rules=G.defaults
data.year??=year
// Recognize the original unedited example in drafts from before language switching.
if(data.sample&&JSON.stringify(data.rows)===JSON.stringify(sampleRows)){
 data.rows=example().rows
}
const courseName=row=>data.sample&&row[4]?tr(row[0]):row[0]
const removeButton=()=>'<button class="del" aria-label="'+tr('Xóa dòng')+'">'+icon('trash',18)+'</button>'
const creditsLabel=n=>language==='en'&&n===1?'1 credit':tr('{0} tín chỉ',n)
const rankLabel=n=>tr(G.rankOf(n,rules))
let semesters=Array.from($('#semester').options,o=>o.text)
const termLabel=t=>semesters[t.semester]+' · '+t.year+'–'+(t.year+1)
const savedTerm=t=>records.find(r=>G.termKey(r.data)===G.termKey(t))
const priorTerms=t=>G.earlier(records.map(r=>r.data),t)

function convert(row){
 const ten=row[3]
 if(ten!==''&&ten!=null) row[2]=+ten>=0&&+ten<=10?G.gradeOf(ten,rules):null
}
function refreshConversions(){
 data.rows.forEach(convert)
 for(const r of records) if(r.data.year) r.data.rows.forEach(convert)
}
refreshConversions()
function showRows(){
 const select=$('#year')
 select.replaceChildren()
 for(let y=Math.max(year+5,data.year);y>=Math.min(year-30,data.year);y--)
   select.add(new Option(y+'–'+(y+1),y))
 select.value=data.year
 $('#semester').selectedIndex=data.semester
 $('#courses').replaceChildren()
 data.rows.forEach(([name,credit,score,ten],i)=>{
  const row=document.createElement('div');row.className='line';row.dataset.index=i
  row.innerHTML=`<input placeholder="${tr('Tên môn học')}" maxlength="100" aria-label="${tr('Tên môn {0}',i+1)}">
    <input type="number" min="1" step="1" inputmode="numeric" aria-label="${tr('Tín chỉ môn {0}',i+1)}" required>
    <input class="tenInput" type="number" min="0" max="10" step="any" inputmode="decimal" placeholder="—" aria-label="${tr('Điểm hệ 10 môn {0}',i+1)}">
    <button class="score"></button><span class="letter"></span>${removeButton()}`
  const [n,c,t,b,,d]=row.children
  n.value=courseName(data.rows[i]);c.value=credit;t.value=ten??''
  n.oninput=()=>{data.rows[i][0]=n.value;if(data.rows[i][4])data.rows[i].pop();calc()}
  c.oninput=()=>{data.rows[i][1]=c.value;calc()}
  t.oninput=()=>{
   const course=data.rows[i]
   course[3]=t.value
   course[2]=null
   convert(course)
   updateScore(i);calc()
  }
  b.onclick=()=>chosen!==null?applyScore(i,chosen):chooseScore(i)
  d.onclick=()=>{data.rows.splice(i,1);showRows()}
  $('#courses').append(row);updateScore(i)
 })
 syncPrior()
 calc()
}
function updateScore(i){
 const s=data.rows[i][2],b=$$('.score')[i]
 b.classList.toggle('empty',s===null);b.innerHTML=s===null?icon('plus'):s+icon('down',15)
 b.setAttribute('aria-label',tr('Điểm môn {0}: {1}',i+1,s??tr('chưa có điểm')))
 b.nextElementSibling.textContent=letter(s)
}
function chooseScore(i){
 dialog(tr('Chọn điểm hệ 4'),'',()=>applyScore(i,null),tr('Xóa điểm'))
 const box=document.createElement('div');box.className='choices'
 grades.forEach(([s,l])=>{const b=document.createElement('button');b.textContent=s+' · '+l;b.classList.toggle('current',data.rows[i][2]===s);b.onclick=()=>{$('#modal').close();applyScore(i,s)};box.append(b)})
 $('#message').append(box)
}
function applyScore(i,s){
 if(s===null||data.rows[i][2]!==s){
  data.rows[i][3]=''
  $$('.tenInput')[i].value=''
 }
 data.rows[i][2]=s;updateScore(i);selectFlower(null);calc()
 const b=$$('.score')[i]
 if(!still)b.animate([{transform:'scale(.9)',background:'#ffe07a'},{transform:'scale(1.1)',background:'#ffe07a'},{transform:'scale(1)'}],{duration:420})
 notify((s===null?tr('Đã xóa điểm'):tr('{0} điểm',s))+' · '+(courseName(data.rows[i]).trim()||tr('Môn {0}',i+1)))
}
function syncPrior(){
 const auto=priorTerms(data).length>0
 for(const key of ['past','credits']){
  const el=$('#'+key)
  el.readOnly=auto
  if(!auto) el.value=data[key]
 }
}
const plan=read('plan',{rank:'1',custom:'',credits:''})
const rankSelect=$('#goalRank'), targetGpa=$('#goal')
const program=$('#programCredits'), remaining=$('#remaining')
program.value=plan.credits
function loadGoalOptions(){
 rankSelect.replaceChildren()
 G.ranks.forEach((name,i)=>rankSelect.add(new Option(tr(name),i)))
 rankSelect.add(new Option(tr('Tự nhập GPA'),'custom'))
 rankSelect.value=plan.rank
 targetGpa.value=plan.rank==='custom'?plan.custom:format(rules.rank[plan.rank])
}
loadGoalOptions()
function updateGoal(){
 const result=$('#goalResult')
 const target=targetGpa.value
 const projection=G.graduation(stats,target,program.value)
 const custom=plan.rank==='custom'
 const label=custom?'GPA '+target:tr('loại {0} (GPA ≥ {1})',tr(G.ranks[plan.rank]),format(target))
 remaining.disabled=!stats
 remaining.value=projection?.remaining??''
 $('#goalProgress').hidden=!projection
 result.dataset.state=''
 if(!stats){
  result.textContent=tr('Kiểm tra lại bảng điểm để tính mục tiêu.')
  return
 }
 if(!projection){
  result.textContent=!program.value&&!program.validity.badInput?
   tr('Đã có điểm cho {0} tín chỉ. Nhập tổng tín chỉ toàn khóa để xem điểm cần đạt.',stats.total):
   !G.validCredits(program.value)?tr('Tổng tín chỉ phải là số nguyên dương.'):
   tr('Tổng tín chỉ không thể nhỏ hơn {0} tín chỉ đã tính GPA.',stats.total)
  return
 }
 const {maximum,needed}=projection
 $('#creditProgress').max=+program.value
 $('#creditProgress').value=stats.total
 $('#progressLabel').textContent=tr('Đã có điểm {0}/{1} tín chỉ · GPA hiện tại {2}',stats.total,program.value,format(stats.all))
 if(!target||!targetGpa.validity.valid){
  result.textContent=tr('Nhập GPA mục tiêu từ 0 đến 4.')
  return
 }
 const reached=(custom?maximum:G.round(maximum))+1e-9>=+target
 result.dataset.state=reached?'ok':'limit'
 if(!projection.remaining){
  result.textContent=tr('Đã tính đủ tín chỉ. GPA {0} · {1}',format(maximum),rankLabel(maximum))+
   (reached?tr(' — đã đạt mục tiêu.'):tr(' — chưa đạt mục tiêu.'))
 }else if(needed===Infinity){
  result.textContent=tr('Nếu đạt 4.00 cho toàn bộ {0} tín chỉ còn lại, GPA tối đa là {1} ({2}). ',
   projection.remaining,format(maximum),rankLabel(maximum))+
   (reached?tr('Chỉ đạt mục tiêu sau khi làm tròn.'):tr('Chưa đủ để đạt {0}.',label))
 }else if(needed===0){
  result.textContent=tr('GPA vẫn đủ để đạt {0} ngay cả khi điểm trung bình còn lại là 0.',label)
 }else{
  const score=document.createElement('b')
  score.textContent=format(needed)+'/4'
  result.replaceChildren(tr('Để đạt {0}, bạn cần trung bình ít nhất ',label),score,
   tr(' cho {0} tín chỉ còn lại.',projection.remaining))
 }
}
rankSelect.onchange=()=>{
 plan.rank=rankSelect.value
 targetGpa.value=plan.rank==='custom'?plan.custom:format(rules.rank[plan.rank])
 write('plan',plan);updateGoal()
}
targetGpa.oninput=()=>{
 rankSelect.value=plan.rank='custom'
 plan.custom=targetGpa.value
 write('plan',plan);updateGoal()
}
program.oninput=()=>{
 plan.credits=program.value
 write('plan',plan);updateGoal()
}
remaining.oninput=()=>{
 if(remaining.value!==''&&remaining.validity.valid){
  program.value=stats.total + +remaining.value
 }else if(remaining.validity.valid){
  program.value=''
 }else{
  $('#goalProgress').hidden=true
  $('#goalResult').dataset.state='limit'
  $('#goalResult').textContent=tr('Số tín chỉ còn lại phải là số nguyên từ 0 trở lên.')
  return
 }
 program.oninput()
}
function calc(){
 const prior=priorTerms(data)
 const auto=prior.length>0
 const result=G.calculate(data,prior,rules)
 if(auto){
  $('#past').value=format(result.past)
  $('#credits').value=result.before
 }
 const valid=auto||($('#past').validity.valid&&$('#credits').validity.valid&&
   (+data.credits>0?G.validCredits(data.credits)&&data.past!=='':+data.past===0))
 const names=data.rows.filter(r=>r[2]!=null).map(r=>G.courseKey(r[0])).filter(Boolean)
 const error=$('.tenInput:invalid')?tr('Điểm hệ 10 phải nằm trong khoảng từ 0 đến 10.'):
  data.rows.some(([,c,s])=>s!=null&&!G.validCredits(c))?tr('Tín chỉ mỗi môn phải là số nguyên dương.'):
  new Set(names).size!==names.length?tr('Có môn trùng tên trong cùng kỳ. Hãy sửa tên hoặc xóa dòng trùng.'):''
 stats=valid&&!error?result:null
 const now=error?null:result.now, all=stats?.all
 for(const [key,val] of [['now',now],['all',all]]){
  const el=$('#'+key)
  if(el.textContent!==format(val)&&!still)el.animate([{opacity:.4,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:350})
  el.textContent=format(val)
  $('#'+key+'Rank').textContent=rankLabel(val)
 }
 $('#count').textContent=error?'—':creditsLabel(result.credits)
 $('#total').textContent=stats?creditsLabel(stats.total):'—'
 $('#ten').textContent=format(error?null:result.ten)
 $('#tenNote').textContent=!error&&result.missingTen?tr('Cần thêm điểm hệ 10 cho {0} môn đã có điểm hệ 4.',result.missingTen):''
 $('#priorNote').textContent=auto?tr('Tự tính từ {0} kỳ trước. Để sửa số liệu ban đầu, mở {1} trong Lịch sử.',prior.length,termLabel(prior[0])):
  tr('Nhập số liệu trước kỳ đầu tiên hoặc để trống cả hai. Không thể nhận diện học lại trong số liệu nhập gộp.')
 $('#repeatNote').textContent=error?'':result.repeats.map(r=>tr(r.keep?'{0}: giữ điểm cũ {1} khi tính tích lũy.':'{0}: dùng điểm mới {1} khi tính tích lũy.',r.name,letter(r.score))).join(' ')
 $('#termNote').textContent=data.sample?tr('Bảng này có dữ liệu mẫu. Chọn “Đặt lại” để bắt đầu với bảng trống.'):
   savedTerm(data)?tr('Kỳ này đã được lưu. Mở lại từ Lịch sử để xem bản đã lưu.'):''
 $('#status').textContent=error||(!valid?tr('Kiểm tra GPA từ 0 đến 4 và số tín chỉ trước kỳ này.'):
  result.missing?tr('Còn {0} môn chưa có điểm. Chỉ tính các môn đã điền.',result.missing):
  !result.credits?tr('Thêm môn học để bắt đầu.'):
  names.length<data.rows.length?tr('Môn chưa đặt tên sẽ được tính riêng ở mỗi kỳ.'):'')
 $('#save').disabled=!stats||now===null
 updateGoal()
 write('draft',data)
}
for(const key of ['past','credits']) $('#'+key).oninput=e=>{data[key]=e.target.value;calc()}
for(const key of ['year','semester']) $('#'+key).onchange=()=>{
 data.year=+$('#year').value;data.semester=$('#semester').selectedIndex
 syncPrior();calc()
}
$('#add').onclick=()=>{data.rows.push(['',3,null]);showRows();$('#courses .line:last-child input').focus()}
function openTerm(term){
 data=clone(term)
 data.year??=year
 selectFlower(null);showRows();location.hash='gpa'
}
$('#reset').onclick=()=>dialog(tr('Đặt lại bảng điểm?'),tr('Xóa dữ liệu đang nhập của kỳ này. Lịch sử đã lưu vẫn được giữ lại.'),()=>openTerm(empty(data.year,data.semester)),tr('Đặt lại'))
$('#nextTerm').onclick=()=>{
 const next=empty(data.year+(data.semester===2?1:0),(data.semester+1)%3)
 const go=()=>openTerm(savedTerm(next)?.data||next)
 if(JSON.stringify(savedTerm(data)?.data)===JSON.stringify(data)) go()
 else dialog(tr('Chuyển sang {0}?',termLabel(next)),tr('Thay đổi chưa lưu sẽ bị mất và không được tính vào kỳ sau.'),go,tr('Chuyển kỳ'))
}
function saveHistory(next){
 if(!write('history',next)){notify(tr('Không lưu được. Hãy kiểm tra bộ nhớ trình duyệt.'));return false}
 records=next
 syncPrior();calc()
 return true
}
$('#save').onclick=()=>{
 const old=savedTerm(data)
 const save=()=>{
  const snapshot=clone(data)
  if(snapshot.sample) for(const row of snapshot.rows){
   if(row[4]){row[0]=courseName(row);row.pop()}
  }
  delete snapshot.sample
  if(priorTerms(data).length) snapshot.past=snapshot.credits=''
  const record={data:snapshot,savedAt:Date.now()}
  if(saveHistory([record,...records.filter(r=>r!==old)])){
   data=clone(snapshot);calc();notify(tr('Đã lưu {0}',termLabel(data)))
  }
 }
 if(old) dialog(tr('Cập nhật {0}?',termLabel(data)),tr('Bảng mới sẽ thay thế bản đã lưu của kỳ này và tính lại các kỳ sau.'),save,tr('Cập nhật'))
 else if(data.sample) dialog(tr('Lưu bảng điểm này?'),tr('Bảng được tạo từ dữ liệu mẫu. Hãy kiểm tra các môn, GPA và tín chỉ trước kỳ này trước khi lưu.'),save,tr('Lưu kết quả'))
 else save()
}
function selectFlower(v){
 chosen=v
 $$('.flower').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.value===v)))
 document.body.classList.toggle('aim',chosen!==null)
 $('#hint').textContent=chosen===null?tr('Kéo hoa hướng dương vào ô điểm, hoặc chọn hoa rồi chạm vào ô cần điền.'):tr('Đã chọn {0} điểm. Chạm vào ô cần điền hoặc chọn lại bông hoa để hủy.',v)
}
function track(){
 if(!drag?.ghost)return
 const {x,y}=drag
 drag.ghost.style.left=x+'px';drag.ghost.style.top=y+'px'
 const hit=document.elementFromPoint(x,y)?.closest('#courses .line')
 if(hit!==drag.target){
  drag.target?.classList.remove('hot');drag.target=hit;hit?.classList.add('hot')
 }
}
function scrollDrag(){
 if(!drag?.ghost)return
 if(drag.y>innerHeight-60||drag.y<50){scrollBy(0,drag.y<50?-10:10);track()}
 drag.frame=requestAnimationFrame(scrollDrag)
}
function finish(drop){
 if(!drag)return
 let d=drag;drag=null
 cancelAnimationFrame(d.frame);d.target?.classList.remove('hot');d.ghost?.remove()
 if(d.ghost){
  if(drop&&d.target)applyScore(+d.target.dataset.index,d.value)
  else selectFlower(null)
 }else if(drop)selectFlower(chosen===d.value?null:d.value)
}
for(const [v] of grades.slice(0,5)){
 const b=document.createElement('button')
 b.className='flower';b.dataset.value=v;b.innerHTML='<span>'+v+'</span>';b.setAttribute('aria-label',tr('Chọn {0} điểm',v));b.setAttribute('aria-pressed','false')
 $('#garden').append(b)
 b.oncontextmenu=e=>e.preventDefault()
 b.onpointerdown=e=>{
  if(drag||e.button!==0)return
  b.setPointerCapture(e.pointerId)
  drag={value:v,startX:e.clientX,startY:e.clientY,id:e.pointerId}
 }
 b.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  drag.x=e.clientX;drag.y=e.clientY
  if(!drag.ghost&&Math.hypot(drag.x-drag.startX,drag.y-drag.startY)>6){
   drag.ghost=document.createElement('div');drag.ghost.className='ghost';drag.ghost.innerHTML=b.innerHTML
   document.body.append(drag.ghost);selectFlower(v);scrollDrag()
  }
  track()
 }
 b.onpointerup=e=>{if(drag?.id===e.pointerId){drag.x=e.clientX;drag.y=e.clientY;track();finish(true)}}
 b.onlostpointercapture=b.onpointercancel=e=>{if(drag?.id===e.pointerId)finish(false)}
 b.onclick=e=>{if(e.detail===0)selectFlower(chosen===v?null:v)}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){finish(false);selectFlower(null)}})
window.addEventListener('blur',()=>finish(false))
function historyList(){
 const list=$('#records')
 list.textContent=records.length?'':tr('Chưa có kết quả nào. Chọn “Lưu kết quả” trong mục Tính GPA để lưu bảng điểm.')
 const ordered=[...records].sort((a,b)=>(G.termKey(b.data)||0)-(G.termKey(a.data)||0))
 for(const r of ordered){
  const legacy=!r.data.year
  const result=legacy?r:G.calculate(r.data,priorTerms(r.data),rules)
  const row=document.createElement('div');row.className='entry'
  row.innerHTML='<span><b></b><small></small></span><span></span><button class="link">'+tr('Mở lại')+'</button>'+removeButton()
  row.querySelector('b').textContent=legacy?semesters[r.data.semester]+' · '+tr('Chưa có năm học'):termLabel(r.data)
  const date=r.savedAt?new Date(r.savedAt).toLocaleString(language==='en'?'en-US':'vi-VN',{dateStyle:'short',timeStyle:'short'}):r.date
  row.querySelector('small').textContent=legacy?date+' · '+tr('Mở lại, chọn năm và lưu để tính tích lũy.'):date
  row.children[1].textContent=tr('Học kỳ {0} · Tích lũy {1} · {2}',format(result.now),format(result.all),creditsLabel(result.total))+
   (legacy?'':' · '+rankLabel(result.all))
  row.children[2].onclick=()=>dialog(tr('Mở bảng điểm?'),tr('Bảng này sẽ thay thế dữ liệu đang nhập.')+(legacy?tr(' Hãy kiểm tra năm học và số liệu trước kỳ này khi lưu.'):''),()=>openTerm(r.data),tr('Mở lại'))
  row.children[3].onclick=()=>dialog(tr('Xóa bản lưu?'),tr('Không thể khôi phục bản này. GPA của các kỳ sau sẽ được tính lại.'),()=>{
   if(saveHistory(records.filter(item=>item!==r))) historyList()
  },tr('Xóa'))
  list.append(row)
 }
}

function translatePart(row){
 const [name,score,weight,del]=row.children
 name.placeholder=tr('Hạng mục')
 name.setAttribute('aria-label',tr('Hạng mục'))
 score.setAttribute('aria-label',tr('Điểm trên 10'))
 weight.setAttribute('aria-label',tr('Trọng số phần trăm'))
 del.setAttribute('aria-label',tr('Xóa dòng'))
 if(name.dataset.defaultName)name.value=tr(name.dataset.defaultName)
}
function part(name='',score='',weight=''){
 const row=document.createElement('div');row.className='part'
 row.innerHTML='<input><input type="number" step="any" min="0" max="10" placeholder="—" required><input type="number" step="any" min="0" max="100" required>'+removeButton()
 if(name)row.children[0].dataset.defaultName=name
 translatePart(row)
 row.children[1].value=score;row.children[2].value=weight
 row.children[3].onclick=()=>{
  const current=$('#unknown').selectedIndex
  const index=$$('#parts .part').indexOf(row)
  row.remove()
  updateOptions(index<current?current-1:current)
  calcSubject()
 }
 $('#parts').append(row)
}
function updateOptions(index){
 const select=$('#unknown')
 select.replaceChildren()
 $$('#parts .part').forEach((r,i)=>select.add(new Option(r.children[0].value.trim()||tr('Hạng mục {0}',i+1),i)))
 select.selectedIndex=index>=0&&index<select.length?index:select.length-1
}
part('Chuyên cần','',10);part('Giữa kỳ','',30);part('Cuối kỳ','',60)
updateOptions(2)
$('#target').value=rules.scale.at(-2)
$('#addPart').onclick=()=>{part();updateOptions($('#unknown').selectedIndex);calcSubject()}
function calcSubject(){
 const parts=$$('#parts .part').map(r=>({score:r.children[1].value,weight:r.children[2].value}))
 const i=$('#unknown').selectedIndex,target=$('#target').value
 const {total,weightsOK,score,needed}=G.subject(parts,i,target)
 const converted=score===null?null:G.gradeOf(score,rules)
 $('#sum').textContent=tr('Tổng {0}%',+total.toFixed(3))
 $('#subjectStatus').textContent=!weightsOK?tr('Điền trọng số từng hạng mục sao cho tổng bằng 100%.'):
  score===null?tr('Điền đủ điểm từ 0 đến 10 để xem tổng kết.'):''
 $('#subjectResult').textContent=format(score)
 $('#converted').textContent=format(converted)
 $('#subjectLetter').textContent=letter(converted)
 $('#passNote').textContent=tr('Ngưỡng qua môn (D) là {0}/10. Dự tính bỏ qua điểm của hạng mục đã chọn và không áp dụng điểm liệt.',format(rules.scale.at(-2)))
 $('#needed').textContent=!weightsOK?tr('Kiểm tra lại trọng số để dự tính.'):
  !(+parts[i]?.weight>0)?tr('Chọn hạng mục có trọng số lớn hơn 0.'):
  !target||!$('#target').validity.valid?tr('Nhập mục tiêu từ 0 đến 10.'):
  needed===null?tr('Nhập điểm các hạng mục còn lại để dự tính.'):
  needed===Infinity?tr('Ngay cả 10 điểm cũng chưa đủ đạt mục tiêu này.'):
  needed===0?tr('Bạn đã đủ điểm cho mục tiêu này, kể cả khi được 0.'):
  tr('{0} cần ít nhất {1}/10.',$('#unknown').selectedOptions[0].text,format(needed))
 $('#transfer').disabled=score===null||!$('#weight').validity.valid
 return {converted,score}
}
$('#mon').oninput=e=>{
 if(e.target.matches('#parts .part input:first-child')){
  delete e.target.dataset.defaultName
  updateOptions($('#unknown').selectedIndex)
 }
 calcSubject()
}
$('#transfer').onclick=()=>{
 const name=$('#subject').value.trim()
 if(!name){$('#subject').focus();notify(tr('Hãy nhập tên môn học'));return}
 const {converted,score}=calcSubject()
 if($('#transfer').disabled)return
 const row=[name,+$('#weight').value,converted,score]
 const i=data.rows.findIndex(r=>G.courseKey(courseName(r))===G.courseKey(name))
 const sample=example()
 sample.rows.forEach(convert)
 const untouched=data.sample&&JSON.stringify(data)===JSON.stringify(sample)
 function save(){
  if(untouched)data={...empty(data.year,data.semester),rows:[row]}
  else if(i>=0)data.rows[i]=row
  else if(data.rows.length===1&&!data.rows[0][0]&&data.rows[0][2]===null)data.rows[0]=row
  else data.rows.push(row)
  showRows();location.hash='gpa';notify(tr('Đã cập nhật {0}',name))
 }
 if(!untouched&&i>=0)dialog(tr('Cập nhật điểm?'),tr('Môn {0} đã có trong bảng. Thay tín chỉ và điểm của môn này?',name),save,tr('Cập nhật'))
 else save()
}

function displayRules(value){
 for(const [id,labels,max] of [['scale',grades.map(([s,l])=>l+' ('+s+')'),10],['rank',G.ranks.map(name=>tr(name)),4]]){
  const box=$('#'+id)
  box.replaceChildren()
  labels.forEach((text,i)=>{
   const label=document.createElement('label')
   label.textContent=text
   const input=document.createElement('input')
   Object.assign(input,{type:'number',min:0,max,step:0.01,required:true,value:value[id][i],readOnly:i===labels.length-1})
   label.append(input);box.append(label)
  })
 }
 $('#repeat').value=value.repeat
 $('#ruleError').textContent=''
}
$$('.rulesButton').forEach(b=>b.onclick=()=>{displayRules(rules);$('#rules').showModal()})
$('#closeRules').onclick=()=>$('#rules').close()
$('#defaults').onclick=()=>displayRules(G.defaults)
$('#ruleForm').onsubmit=e=>{
 e.preventDefault()
 const numbers=id=>$$('#'+id+' input').map(el=>+el.value)
 const next={scale:numbers('scale'),rank:numbers('rank'),repeat:$('#repeat').value}
 if(!G.validRules(next)){
  $('#ruleError').textContent=tr('Mỗi ngưỡng phải lớn hơn ngưỡng ngay dưới nó.')
  return
 }
 if(!write('rules',next)){
  $('#ruleError').textContent=tr('Không lưu được. Hãy kiểm tra bộ nhớ trình duyệt.')
  return
 }
 if(+$('#target').value===rules.scale.at(-2))$('#target').value=next.scale.at(-2)
 rules=next
 loadGoalOptions()
 refreshConversions()
 showRows();calcSubject();historyList()
 $('#rules').close()
 notify(tr('Đã cập nhật cách tính điểm'))
}
function route(){
 let key=location.hash.slice(1)
 if(!['mon','history'].includes(key))key='gpa'
 finish(false);selectFlower(null)
 document.body.classList.toggle('other',key!=='gpa')
 $$('nav a').forEach(a=>{const on=a.hash==='#'+key;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 $$('main section').forEach(s=>s.hidden=s.id!==key)
 $('h1').textContent={gpa:tr('Vườn điểm'),mon:tr('Điểm môn học'),history:tr('Lịch sử tính điểm')}[key]
 if(key==='history')historyList()
 window.scrollTo(0,0)
}
$('#language').onclick=()=>{
 const scroll=window.scrollY
 translatePage(language==='vi'?'en':'vi')
 write('language',language)
 $('#toast').classList.remove('visible')
 semesters=Array.from($('#semester').options,o=>o.text)
 setMotion()
 $$('.flower').forEach(b=>b.setAttribute('aria-label',tr('Chọn {0} điểm',b.dataset.value)))
 $$('#parts .part').forEach(translatePart)
 updateOptions($('#unknown').selectedIndex)
 loadGoalOptions()
 showRows();calcSubject();route()
 window.scrollTo(0,scroll)
}
showRows();calcSubject();route()
window.onhashchange=route
window.addEventListener('load',()=>scrollTo(0,0))
