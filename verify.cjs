// Run with Node.js from the project directory. No dependencies required.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const source = fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const {stress,rosette,examples} = new Function(source.split('const fmt=')[0]+';return {stress,rosette,examples}')()
function close(a,b,t=1e-8){assert.ok(Number.isFinite(a)&&Math.abs(a-b)<t,a+' vs '+b)}
let checks=0
for(const [name,inputs,expected] of examples){
 const result = (inputs.length===4?stress:rosette)(...inputs)
 for(const key in expected){close(result[key],expected[key],1e-5);checks++}
}
console.log(checks+' worked comparisons passed')
for(let i=-180;i<=180;i++){
 const a=i*Math.PI/180,c=Math.cos(a),s=Math.sin(a),z=stress(70,10,40,i)
 close(z.n,70*c*c+10*s*s+80*s*c)
 close(z.q,40*(c*c-s*s)-60*c*s)
 close(z.n+z.t,80)
 for(const type of ['rect','delta']){
  const read=d=>320*Math.cos(a+d)**2-80*Math.sin(a+d)**2
  const step=type==='rect'?Math.PI/4:Math.PI/3
  const r=rosette(type,read(0),read(step),read(2*step),200,.3,i)
  close(r.e1,320);close(r.e2,-80)
  close(r.g,-400*Math.sin(2*a))
  close(r.hi,200*(.320-.3*.080)/.91)
 }
}
assert.equal(stress(10,10,0,65).a,null)
console.log('361 rotations, 722 gauge sets and equal biaxial stress passed')
