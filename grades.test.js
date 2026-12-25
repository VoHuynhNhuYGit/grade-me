const test = require('node:test')
const assert = require('node:assert/strict')
const G = require('./grades')
const rules = G.defaults
const term = (semester, rows, year=2026) => ({semester, rows, year, past:'', credits:''})

test('Quy đổi cả điểm nhập bằng bàn phím và điểm tính từ thành phần', () => {
  for (const [i,limit] of rules.scale.entries()) {
    assert.equal(G.gradeOf(String(limit),rules),G.grades[i][0])
    if (limit) assert.equal(G.gradeOf(limit-0.01,rules),G.grades[i+1][0])
  }
  assert.equal(G.gradeOf('8.495',rules),4)
  assert.equal(G.gradeOf('9',rules),4)
  assert.equal(G.gradeOf('8.3',{...rules,scale:[8.2,...rules.scale.slice(1)]}),4)
})

test('Kiểm tra ngưỡng và xếp loại GPA', () => {
  assert.ok(G.validRules(rules))
  assert.ok(!G.validRules({...rules,rank:[4,3,3,2,1,0]}))
  assert.ok(!G.validRules({...rules,scale:[11,...rules.scale.slice(1)]}))
  rules.rank.forEach((n,i)=>assert.equal(G.rankOf(n,rules),G.ranks[i]))
  assert.equal(G.rankOf(null,rules),'—')
})

test('Điểm môn và mục tiêu khi thiếu một hạng mục', () => {
  const parts = [{score:'8',weight:'10'},{score:'7',weight:'30'},{score:'',weight:'60'}]
  const result = target => G.subject(parts,2,target)
  assert.equal(result('4').score,null)
  assert.equal(result('4').needed,1.84)
  assert.equal(result('10').needed,Infinity)
  assert.equal(result('2').needed,0)
  parts[2].score='9'
  assert.equal(result('4').score,8.3)
  assert.equal(result('4').needed,1.84)
  parts[2].weight='50'
  assert.equal(result('4').needed,null)
  assert.equal(result('4').score,null)
  parts[2].weight='60'
  parts[0].score='11'
  assert.equal(result('4').score,null)
  assert.equal(result('4').needed,null)
})

test('Điểm F vẫn tính tín chỉ, bỏ qua môn chưa chấm, không suy ngược hệ 10', () => {
  const t = term(0,[['A',3,4,'9'],['B','2',0,0],['C',1,null]])
  const result = G.calculate(t,[],rules)
  assert.equal(result.now,2.4)
  assert.equal(result.credits,5)
  assert.equal(result.ten,5.4)
  assert.equal(result.missing,1)
  t.rows[1].pop()
  assert.equal(G.calculate(t,[],rules).ten,null)
})

test('GPA mục tiêu dùng tổng điểm chưa làm tròn', () => {
  const result=G.calculate(term(0,[['A',2,3],['B',1,4]]),[],rules)
  assert.equal(G.goal(result,'3.5','3'),3.67)
  assert.equal(G.goal(result,4,3),Infinity)
  assert.equal(G.goal(result,1,3),0)
  assert.equal(G.goal(result,3,0),null)
  assert.equal(G.goal(result,3,1.5),null)
})

test('Mục tiêu Giỏi với 90/120 tín chỉ, GPA hiện tại 3.00', () => {
  const stats = G.calculate({...term(0,[]),past:'3',credits:'90'},[],rules)
  const goal = G.graduation(stats,rules.rank[1],'120')
  assert.deepEqual(goal,{remaining:30,maximum:3.25,needed:3.8})
  assert.equal(G.graduation(stats,rules.rank[0],120).needed,Infinity)
  assert.equal(G.graduation(stats,3.1,120).needed,3.4)
  assert.equal(G.graduation(stats,2,120).needed,0)
})

test('Tổng tín chỉ không hợp lệ, đã đủ tín chỉ và chưa nhập điểm', () => {
  const stats = G.calculate(term(0,[['A',3,4],['B',2,0],['C',2,null]]),[],rules)
  for(const input of ['',0,-1,4,5.5])assert.equal(G.graduation(stats,3.2,input),null)
  assert.deepEqual(G.graduation(stats,3.2,5),{remaining:0,maximum:2.4,needed:null})
  const empty=G.calculate(term(0,[]),[],rules)
  assert.deepEqual(G.graduation(empty,3.2,120),{remaining:120,maximum:4,needed:3.2})
})

test('Tích lũy lấy đúng các kỳ trước, bỏ bản cũ thiếu năm và không cộng trùng điểm ban đầu', () => {
  const first={...term(0,[['A',3,4]]),past:'3.4',credits:'40'}
  const summer=term(2,[['B',2,3]])
  const now=term(0,[['C',2,3.5]],2027)
  const earlier=G.earlier([summer,now,first,term(1,[],2027),{semester:1}],now)
  assert.deepEqual(earlier,[first,summer])
  const result=G.calculate(now,earlier,rules)
  assert.equal(result.before,45)
  assert.equal(result.total,47)
  assert.equal(result.all,161/47)
})

test('Học lại nhiều lần, thay đổi tín chỉ và cách tính tích lũy', () => {
  const prior=[term(0,[['Toán cao cấp',2,0]]),term(1,[[' TOÁN  cao cấp ',3,4]])]
  const current=term(2,[['Toán cao cấp',2,3]])
  for(const [repeat,total,all] of [['best',3,4],['last',2,3],['all',7,18/7]]){
    const result=G.calculate(current,prior,{...rules,repeat})
    assert.equal(result.total,total)
    assert.equal(result.all,all)
    assert.equal(result.now,3)
  }
})
