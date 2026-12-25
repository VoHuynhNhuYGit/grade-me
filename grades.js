// Dùng chung cho trang web và các bài kiểm thử Node.
const GradeMath = (() => {
  const grades = [[4,'A'],[3.5,'B+'],[3,'B'],[2.5,'C+'],[2,'C'],[1.5,'D+'],[1,'D'],[0,'F']]
  const ranks = ['Xuất sắc','Giỏi','Khá','Trung bình','Yếu','Kém']
  const defaults = {
    scale: [8.5,8,7,6.5,5.5,5,4,0],
    rank: [3.6,3.2,2.5,2,1,0],
    repeat: 'best'
  }
  const round = n => Math.round((Number(n) + 1e-9) * 100) / 100
  const validNumber = (v,max) => v !== '' && v != null && +v >= 0 && +v <= max
  const validCredits = n => Number.isSafeInteger(+n) && +n > 0
  const courseKey = name => name.normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase()
  const termKey = term => term.year * 3 + term.semester
  const gradeOf = (n,rules) => grades[rules.scale.findIndex(limit => round(n) >= limit)][0]
  const rankOf = (n,rules) => n == null ? '—' : ranks[rules.rank.findIndex(limit => round(n) >= limit)]

  function validRules(rules) {
    const descending = (a,size,max) => Array.isArray(a) && a.length === size && a[size-1] === 0 &&
      a.every((v,i) => Number.isFinite(v) && v <= max && (!i || v < a[i-1]))
    return descending(rules?.scale,grades.length,10) && descending(rules.rank,ranks.length,4) &&
      ['best','last','all'].includes(rules.repeat)
  }

  // Bỏ trống đúng hạng mục đang dự tính vẫn cho phép tìm điểm cần đạt.
  function subject(parts,index,target) {
    const total = parts.reduce((sum,p) => sum + +p.weight,0)
    const weightsOK = Math.abs(total - 100) < 1e-6 && parts.every(p => validNumber(p.weight,100))
    const known = parts.filter((_,i) => i !== index)
    const complete = list => list.every(p => validNumber(p.score,10))
    const sum = list => list.reduce((s,p) => s + p.score * p.weight / 100,0)
    const score = weightsOK && complete(parts) ? round(sum(parts)) : null
    const weight = +parts[index]?.weight
    const needed = weightsOK && weight > 0 && complete(known) && validNumber(target,10)
      ? required((target - sum(known)) * 100 / weight,10) : null
    return {total,weightsOK,score,needed}
  }

  // Mục tiêu dùng điểm chưa làm tròn. Làm tròn lên để không thiếu điểm.
  function required(value,max) {
    const n = Math.max(0,Math.ceil(value * 100 - 1e-8) / 100)
    return n > max ? Infinity : n
  }
  function goal(stats,target,remaining) {
    if (!stats || !validNumber(target,4) || !validCredits(remaining)) return null
    return required((target * (stats.total + +remaining) - stats.points) / remaining,4)
  }

  function graduation(stats,target,programCredits) {
    if (!stats || !validCredits(programCredits) || +programCredits < stats.total) return null
    const remaining = +programCredits - stats.total
    const maximum = (stats.points + 4 * remaining) / programCredits
    const needed = remaining ? goal(stats,target,remaining) : null
    return {remaining,maximum,needed}
  }

  function earlier(history,current) {
    return history.filter(t => t.year && termKey(t) < termKey(current))
      .sort((a,b) => termKey(a) - termKey(b))
  }

  // Mỗi dòng gồm tên, tín chỉ, điểm hệ 4 và điểm hệ 10 (có thể thiếu ở bản cũ).
  function calculate(current,previous,rules) {
    const base = previous[0] || current
    let points = +base.past * +base.credits, total = +base.credits
    const attempts = new Map()
    const repeats = []
    function include([name,c,s],report) {
      if (s == null) return
      const key = courseKey(name)
      const old = key && attempts.get(key)
      if (old && rules.repeat !== 'all') {
        const keep = rules.repeat === 'best' && old.score > s
        if (report) repeats.push({name,keep,score:keep ? old.score : s})
        if (keep) return
        points -= old.points
        total -= old.credits
      }
      const attempt = {points:s*c,credits:+c,score:s}
      if (key) attempts.set(key,attempt)
      points += attempt.points
      total += attempt.credits
    }
    for (const term of previous) for (const row of term.rows) include(row,false)
    const before = total, past = before ? points / before : null
    let credits = 0, earned = 0, ten = 0, missingTen = 0, missing = 0
    for (const row of current.rows) {
      const [,c,s,t] = row
      if (s == null) { missing++; continue }
      credits += +c
      earned += c*s
      if (validNumber(t,10)) ten += c*t
      else missingTen++
      include(row,true)
    }
    return {
      credits, now:credits ? earned/credits : null,
      ten:credits && !missingTen ? ten/credits : null, missingTen, missing,
      past,before,total,points,all:total ? points/total : null,repeats
    }
  }
  return {grades,ranks,defaults,validRules,round,validCredits,courseKey,termKey,gradeOf,rankOf,
    subject,goal,graduation,earlier,calculate}
})()
if (typeof module !== 'undefined') module.exports = GradeMath
