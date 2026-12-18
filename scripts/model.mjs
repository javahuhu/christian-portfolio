// Original surface model. Coordinates are centimetres in bind pose, +Y up, +Z forward.
import { writeFile } from 'node:fs/promises'
import { BufferGeometry, Float32BufferAttribute, MeshStandardMaterial, Mesh, Group, Vector3, Color, CatmullRomCurve3 } from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const { sin, cos, PI, abs, exp, pow, sign } = Math
const vec = (...xyz) => new Vector3(...xyz)
const root = new Group()
root.name = 'Built'
const finishes = {}
function finish(name, color, roughness, metalness = 0, emissive = 0) {
  return finishes[name] = new MeshStandardMaterial({ name, color, roughness, metalness, emissive, vertexColors: true })
}
const ceramic = finish('Porcelain',0xf6f4ff,.29,.16)
const silver = finish('Titanium',0xb8b5cd,.34,.54)
const dark = finish('Graphite',0x302d42,.48,.28)
const seam = finish('Carbon',0x191828,.55,.12)
const luminous = finish('Ion',0xb995ff,.22,.3,0x7442ce)
const white = finish('Light',0xfffaff,.25,0,0xba9cf7)
const skin = finish('Skin',0xffb793,.65)
const hair = finish('Hair',0x261e29,.46)
const ink = finish('Ink',0x1b111e,.63)
const lid = finish('Warmth',0xa25345,.65)
const lip = finish('Lips',0x793b3b,.77)
const eye = finish('Sclera',0xfff4ea,.3)
const iris = finish('Iris',0x613225,.23)
const shine = finish('Glint',0xffffff,.2,0,0xaaaaaa)

let group, pivot, pieces
function begin(name, at, parent = root) {
  group = new Group()
  pivot = vec(...at)
  group.name = name
  group.position.copy(pivot)
  if (parent !== root) group.position.sub(vec(...parent.userData.bind))
  group.userData.bind = at
  parent.add(group)
  pieces = new Map()
  return group
}
function end() {
  for (const [material, surfaces] of pieces) {
    const mesh = new Mesh(mergeGeometries(surfaces), material)
    mesh.name = group.name + '_' + material.name
    group.add(mesh)
  }
}
function surface(material, rows, cols, sample) {
  const positions = [], colors = [], indices = []
  for (let j=0;j<=rows;j++) for(let i=0;i<cols;i++) {
    const [p, shade=1, blush=0] = sample(i*PI*2/cols,j/rows)
    p.sub(pivot).toArray(positions, positions.length)
    colors.push(shade,shade*(1-blush),shade*(1-blush*.81))
    if(j===rows) continue
    const a = j*cols+i, b = j*cols+(i+1)%cols
    indices.push(a,b,a+cols,b,b+cols,a+cols)
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position',new Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new Float32BufferAttribute(colors,3))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  if(!pieces.has(material)) pieces.set(material,[])
  pieces.get(material).push(geo)
}

// Loft between hand-drawn cross sections [height, half-width, depth, x, z, bevel slope, shade].
const power = (v,n) => sign(v)*pow(abs(v),n)
function loft(material, rings, shape=1, deform, cols=32) {
  const rows = rings.map(([y,w,d,x=0,z=0,s=0,c=1]) => [y,w,d,x,z,s,c])
  rows.unshift([...rows[0]])
  rows.push([...rows.at(-1)])
  for (const row of [rows[0],rows.at(-1)]) row[1]=row[2]=row[5]=0
  surface(material,rows.length-1,cols,(a,t)=>{
    const [y,w,d,x,z,s,c] = rows[Math.round(t*(rows.length-1))]
    const u=power(sin(a),shape), v=power(cos(a),shape)
    const p = vec(x+w*u,y+s*abs(u),z+d*v)
    return deform ? deform(p,u,v,c) : [p,c]
  })
}
function oval(mat,x,y,z,w,h,d,tilt=0, turn=0) {
  surface(mat,12,24,(a,t)=>{
    const b = (t-.5)*PI
    const p = vec(w*sin(a)*cos(b),h*sin(b),d*cos(a)*cos(b))
    p.applyAxisAngle(vec(0,0,1),tilt).applyAxisAngle(vec(0,1,0),turn)
    return [p.add(vec(x,y,z)),.89+.11*t]
  })
}
// Variable section sweeps for hair, fingers and the inlaid panel edges.
function sweep(mat,points,depth=1,axis=[0,0,1],cols=10) {
  const curve = new CatmullRomCurve3(points.map(([x,y,z])=>vec(x,y,z)))
  const steps = 4*(points.length-1)
  const ref = vec(...axis)
  surface(mat,steps,cols,(a,t)=>{
    const i = Math.min(points.length-2,Math.floor(t*(points.length-1)))
    const r = points[i][3]+(points[i+1][3]-points[i][3])*(t*(points.length-1)-i)
    const tangent = curve.getTangent(t)
    const right = tangent.clone().cross(ref).normalize()
    const front = right.clone().cross(tangent)
    return [curve.getPoint(t).addScaledVector(right,sin(a)*r).addScaledVector(front,cos(a)*r*depth),.84+.16*cos(a)]
  })
}
const sides = [-1,1]
const head = begin('Head',[0,140,0])
loft(skin,[[139,6,6,0,0,0,.5],[141,6.4,6.3],[147,6.5,6.5,0,-1,0,.59],[152,8,7]])
const falloff = (x,y,w,h) => exp(-(x*x/w/w+y*y/h/h))
loft(skin,[
  [143.6,3.2,4,0,8],[144,5.4,6,0,6.7],[145,7.6,8.9,0,4.3],[147,10.3,11.4,0,2],
  [149,12,12.8,0,.9],[151,13,13.5,0,.5],[153,13.7,13.85,0,.4],[155,14,14.1,0,.2],
  [157,14.2,14.2],[159,14.25,14.25],[161,14.3,14.4],[163,14.5,14.6],[166,14.6,14.7],
  [169,14,14],[172,13,12.5],[175,10,10],[177,6,6],[178,1,1]
],.85,(p,u,v,c)=>{
  if(v<0) return [p,c*.88]
  const x=abs(p.x), y=p.y
  const socket=falloff(x-6,y-157.5,4,2.1), cheek=falloff(x-8,y-153.8,4,2.6)
  p.z+=.73*cheek-.84*socket+.84*falloff(x,y-156,1.7,4)+.46*falloff(x,y-149,5,2)
  return [p,c*(1-.17*socket-.23*falloff(x,y-169,18,3)),.32*cheek+.18*socket]
},64)
for (const s of sides) {
  oval(skin,14*s,154,-.6,3.3,4.4,2.4,-s*.28)
  oval(lid,15*s,154.5,1,1.7,2.8,.8,-s*.28)
  oval(skin,14.6*s,153.7,1.65,1.2,1.65,.65,-s*.35)
  sweep(hair,[[2.3*s,161.5,14.6,.12],[3*s,162,14.6,.88],[6.7*s,162.6,13.5,1.05],[9*s,162,12,.62],[10.7*s,161.1,10.3,.02]],.6)
}
oval(skin,0,154,14.65,1.88,1.48,1.88)
for(const s of sides) {
  oval(skin,1.22*s,153.55,14.35,.96,.72,.9)
  oval(lid,1.04*s,153.16,15.08,.47,.21,.25,.1*s)
}
sweep(lip,[[-5,150.55,13.08,0],[-4.48,150.05,13.65,.24],[-2.3,149.4,14.01,.27],[.6,149.32,14.15,.23],[3.2,149.74,13.87,.19],[4.28,150.34,13.6,.04]])
sweep(lid,[[-2.2,148.4,13.7,0],[0,148.25,13.96,.23],[2,148.6,13.8,0]],.56)
// Fitted hairline, short sides and swept, individually tapered locks.
loft(hair,[[147,10,10,0,-4],[151,13,13,0,-3],[156,14.7,15,0,-1],[162,15.6,15.9],[168,15.9,16.6],[173,14.8,15.6],[177,11,12],[179,6,7],[179.8,1,1]],1,(p,u,v)=>{
  const edge=147+20*Math.min(1,Math.max(0,(v+.13)*1.65)) + 6*abs(u)*(1-Math.max(v,0))
  p.y+=Math.max(0,edge-147)*Math.max(0,(175-p.y)/28)
  if(v>.23 && p.y<169) p.z -= Math.max(0,169-p.y)*2.5
  return [p]
},48)
const locks = [
 [[-13,156,6,0],[-14.7,162,6,2.4],[-11,168,10,3.6],[-6,171,13,4.8],[3,174,13,5.4],[7,171,12,4.4],[8,166,12,.1]],
 [[7,166,13,0],[7,172,14,3.3],[3,176,14,4.8],[-3,175,15,4.5],[-9,170,15,3.6],[-15,168,10,2.6],[-20,168,6,.03]],
 [[6,178,8,.3],[1,181,9,2.75],[-6,178,10,3.8],[-12,173,9,4],[-17,172,5,2.2],[-19,175,3,.01]],
 [[2,177,-2,3],[-6,178,1,4.9],[-12,177,2,3],[-15,181,1,.01]],
 [[7,166,13,.05],[9.4,171,12,2.7],[13.5,170,10,3],[16,165,8,2.75],[18,163,6,1.4],[20,165,4,.02]],
 [[7,172,4,3],[12,174,5,3.3],[16.8,170,4,2.5],[18,166,-1,.06]],
 [[9,170,12,0],[12.7,167,11,2.55],[14.5,162,9,2],[17.5,160,8,.05]],
 [[3,173,16,0],[-3,170,18,2.4],[-8,166,16,1.95],[-14,165,12,1.3],[-17,168,10,.03]],
 [[-6,174,8,1],[-13,168,9,3],[-16,164,6,3],[-19,161,3,.02]]
]
for(const strand of locks) sweep(hair,strand,1.05,[0,0,1],16)
for(const s of sides){
  sweep(hair,[[15*s,165,4,2],[14*s,161,6,2.1],[13.7*s,155.5,5,.25]])
  sweep(hair,[[12*s,165,-6,3],[14*s,155,-5,2.9],[12*s,147,-6,1.8],[10*s,144,-5,.06]])
}
end()
begin('Eyes',[0,157.5,0],head)
for(const s of sides){
  oval(eye,5.97*s,157.5,12.66,3.65,2.18,1.23,s*.04,s*.34)
  oval(iris,5.7*s,157.64,13.69,1.93,2.02,.56,0,s*.34)
  oval(ink,5.69*s,157.99,14,1.31,1.55,.49,0,s*.34)
  oval(shine,5.7*s-.58,158.69,14.43-.16*s,.45,.45,.22)
  oval(shine,5.7*s+.55,157.27,14.39-.2*s,.18,.18,.1)
  sweep(ink,[[2.45*s,157.5,13.94,.03],[3.6*s,159.1,14,.28],[6*s,159.78,13.2,.41],[8.5*s,159,12,.37],[9.95*s,157.6,10.9,.02]])
}
end()
// The plating wraps around a continuous pressure suit. Each plate returns into its gasket.
function band(mat,x,y,z,w,d,h,s=0) {
  loft(mat,[[y-h/2,w*.91,d*.91,x,z,s,.65],[y-h*.37,w,d,x,z,s],[y+h*.36,w,d,x,z,s],[y+h/2,w*.93,d*.93,x,z,s]],.88)
}
function diamond(mat,y,z,r,d) {
  const profile=[[0,.91],[.28,1],[.72,1],[1,.92],[1,0]]
  surface(mat,4,32,(a,t)=>{
    const [h,k]=profile[t*4]
    return [vec(-power(sin(a),1.9)*r*k,y+power(cos(a),1.9)*r*k,z+h*d)]
  })
}
begin('Core',[0,115,0])
loft(dark,[[94,12,8],[99,13,9],[108,13,9],[115,16,10],[126,21,11],[132,20,10],[136,11,8],[139,8,7]],.86)
for(let i=0;i<3;i++){
  const y=96+6*i,w=13+i
  loft(i===0?silver:ceramic,[[y,w-1,8.8,0,0,1,.6],[y+.6,w,9.7,0,0,1],[y+4,w+.8,10.4,0,0,2],[y+6,w+1,10.1,0,0,2,.77]],.82)
}
band(seam,0,95,0,12.8,9.1,3)
band(luminous,0,93.8,0,10,7,.9)
loft(ceramic,[[111,11,10,0,0,8,.67],[112,15.2,11.5,0,0,8],[115,17.4,12.2,0,0,8],[119,18.7,13,0,0,7],[124,20,13.5,0,0,3],[131,20.6,12,0,0,-1],[134,19.5,11,0,0,-1],[136,14,9,0,0,-1],[137,7.3,7.1]],.83)
band(silver,0,136.8,0,10,8.7,1.7)
band(dark,0,139,0,8.1,7.6,3.6)
band(luminous,0,140.7,0,6.9,6.7,.74)
for(const s of sides){
  oval(seam,s*20,128,0,4.7,10.8,10,-s*.13)
  oval(silver,s*21.8,128.3,0,3.6,10,9.6,-s*.13)
  oval(dark,s*22.8,128.3,0,3.3,9.4,9.4,-s*.13)
  oval(luminous,s*25.5,128.3,0,1,7.3,7.3,-s*.13)
  oval(seam,s*25.98,128.3,0,.94,6.2,6.2,-s*.13)
  sweep(silver,[[2*s,114,12,.03],[9*s,120,12.9,.26],[14*s,123,11.7,.31],[18*s,124,8.9,.08]])
  sweep(dark,[[10*s,128,12.36,.05],[11*s,128.25,11.95,.59],[14*s,128.72,11.1,.6],[15*s,129,10.6,.02]])
  sweep(silver,[[12*s,133.9,9.45,.05],[14*s,133.15,9.2,.74],[18*s,132,7.7,.53],[19*s,131,6,.01]])
  sweep(dark,[[11*s,101,6,.2],[13*s,110,6,1],[14*s,116,7.1,1.5],[17.8*s,120,5,.1]])
}
diamond(silver,124,12.4,9.66,1.65)
diamond(luminous,124,14,8.55,1.1)
diamond(white,124,15,6.8,.8)
diamond(luminous,124,15.77,4.7,.32)
diamond(white,124,16,3.86,.76)
end()

for(const s of sides) {
  const side=s<0?'R':'L'
  const arm = begin('Arm_'+side,[22*s,129,0])
  // Recessed coupling sits inside the torso gasket after assembly.
  oval(dark,21*s,128,0,1.8,7.7,7.7)
  oval(silver,19.7*s,128,0,.88,6.6,6.6)
  oval(luminous,19.1*s,128,0,.66,6,6)
  oval(seam,18.8*s,128,0,.67,4.95,4.95)
  const shell = (m,rings)=>loft(m,rings.map(([y,w,d,x,...tail])=>[y,w,d,s*x,...tail]),.9)
  shell(dark,[[102,4.1,4.6,30],[111,5,5,29],[120,5.8,6.1,27],[128,6,6.8,25],[131,4,5,24]])
  shell(ceramic,[[108,4.7,4.6,29.7,0,2,.62],[109,5.3,5,29.7,0,1],[115,6.1,6.6,28],[121,6.1,6.8,27],[124,4,5,26]])
  shell(ceramic,[[120,6,6.7,26.7,0,-2,.68],[122,7.25,8,27,0,-2],[126,7.8,8.6,26.8],[132,7.5,8.6,26],[135,6,7.4,25.8],[137,3.8,5.1,25.5],[137.6,1.8,2.4,25.5]])
  sweep(silver,[[23*s,121,5,.01],[28*s,123,7.82,.3],[33*s,120,5.3,.3],[34*s,119,3,.01]])
  sweep(luminous,[[32*s,131,5.9,.01],[33*s,130,4.8,.58],[34*s,126,3,.52],[34.25*s,125,2,.02]])
  oval(dark,30.7*s,104,0,5.6,5.9,5.6)
  oval(silver,35.6*s,104,0,1.2,4,4)
  end()
  const forearm=begin('Forearm_'+side,[31*s,104,0],arm)
  shell(dark,[[78,3.6,3.9,34,4],[89,4.6,5,33,2],[104,4.7,4.7,31]])
  shell(ceramic,[[81,3.95,4.5,34,3.6,0,.71],[82,4.7,5,34,3.5],[92,6.4,6,33,1.8],[97,6.8,6.3,32.3,1],[100,6.1,5.9,32,.6,2],[101,4.65,4.3,31,.5,2]])
  sweep(silver,[[35*s,82,8.4,.02],[36*s,91,7.1,.25],[36*s,97,6.2,.23],[35*s,100,5.5,.01]])
  band(silver,34*s,81,3.6,4.8,4.9,1.5)
  band(seam,34*s,79,4,4.5,4.5,2.5)
  band(luminous,34*s,78.3,4,4.45,4.6,.65)
  end()
  begin('Hand_'+side,[34*s,78,4],forearm)
  shell(dark,[[69,2.5,3,35,5],[70,3.1,4.5,35,5],[74,3.5,5,34.7,5],[77,3.7,4.2,34.4,4],[78,3.4,3.7,34,4]])
  oval(silver,37*s,74,5,1.65,3.88,4,.08*s)
  for(let i=0;i<4;i++){
    const z=8.6-2.34*i, y=63+[1,0,.6,2][i]
    sweep(dark,[[35*s,72,z,.8],[35.3*s,69,z,1.37],[35.5*s,y+3.3,z,1.15],[34.2*s,y+.7,z,1],[33.3*s,y,z,.18]],.94)
    oval(silver,36.3*s,68.4,z,.45,1.63,.94,-.1*s)
    oval(seam,35.5*s,y+3.3,z,1.22,.41,1.2)
  }
  sweep(dark,[[34*s,76,7,1.4],[32.3*s,73,9,1.9],[30.8*s,70.3,9.2,1.45],[30.2*s,68.4,8.7,.94],[30*s,68.2,8.3,.1]],1,[1,0,0])
  end()
}
begin('Pelvis',[0,94,0])
loft(dark,[[74,4,5],[76,9,8],[81,16,10],[87,17,10],[93,12,8],[95,10,7]],.88)
loft(ceramic,[[79,3,5,0,5,4],[81,5,6,0,5,6],[86,11,8,0,3,4],[91,14,10,0,1,1],[93,12,8]])
band(silver,0,93,0,14,10,2)
end()
for(const s of sides) {
  const side=s<0?'R':'L'
  const leg = begin('Leg_'+side,[10*s,84,0])
  const plate=(m,rings)=>loft(m,rings.map(([y,w,d,x,...tail])=>[y,w,d,s*x,...tail]),.84)
  plate(dark,[[45,5,6,16,2],[51,6.8,7,15,2],[60,8,8,14],[75,9,9.2,11],[82,8.5,8.6,10],[86,6,6,10]])
  plate(ceramic,[[53,5.8,6,15,2,4,.65],[54,6,7.6,15,2,5],[61,7.4,9.7,14,1,4],[70,9.4,10.3,12,.4,2],[78,9.5,10.8,11,0,-2],[81,8,9.4,11,0,-2],[82,6,7.8,11]])
  sweep(silver,[[16*s,79,9,.01],[18*s,74,8.8,.23],[19*s,65,8.7,.34],[20*s,59,6.8,.01]])
  oval(dark,16*s,47,2,6.3,6.9,7.1)
  oval(silver,21.6*s,47,2,1.4,4.4,4.4)
  oval(seam,22.5*s,47,2,1,3.5,3.5)
  end()
  begin('Shin_'+side,[16*s,47,2],leg)
  plate(dark,[[10,4.5,4.4,21],[22,5.3,6.4,20],[36,6.8,7.5,18,-1],[44,5.5,6.2,16,2]])
  plate(ceramic,[[16,4.7,5.8,20,0,2,.66],[17.2,5.3,6.2,20,0,2],[25,6.9,7.4,19,-.6,2],[34,8,8.8,18,-.6],[39,7,8.3,17,.6],[43.5,5.9,6,16,1.4,-3]])
  plate(ceramic,[[38,2,2.4,17,6,2],[42,4.75,3.6,16.5,6.4],[49,5,3.3,16,6.8,-1],[51,4.3,3,16,6.5,-1],[52,2,2,16,6]])
  sweep(silver,[[15*s,19,3,.05],[16*s,27,6.4,.26],[19*s,37.4,8,.33],[21*s,39,6,.1]])
  sweep(dark,[[24*s,23,2,.03],[25*s,25,3,.68],[25.5*s,31,3,.66],[25.4*s,33,3,.01]])
  band(silver,20.6*s,15,0,5.2,5.7,1.7)
  band(luminous,21*s,12.8,0,4.9,5.3,.92)
  end()
  begin('Foot_'+side,[21*s,12,0])
  const shoe=(mat,rings)=>loft(mat,rings,.66,(p,u,v,c)=>{
    p.x+=s*(21+p.z*.29+v*1.1)
    p.y+=Math.max(0,v)**5*1.2
    return [p,c]
  })
  shoe(dark,[[0,6.7,13.2,0,5],[.65,7.6,14,0,5],[1.5,7.8,14,0,5]])
  shoe(ceramic,[[1.2,7.8,14,0,5],[2,8,14.5,0,5],[4,8,14.5,0,5],[4.5,7.6,14,0,5]])
  shoe(silver,[[4.4,7.5,14,0,5],[4.9,7.6,14,0,5]])
  shoe(ceramic,[[4.8,7.55,14,0,5],[6,7.5,13.9,0,4.9],[7.4,7.24,12.7,0,4],[9,7,10,0,2],[12,6.8,8,0,.2],[15,6.56,6.7,0,-.75],[16,6.1,6.5,0,-1]])
  shoe(dark,[[15.6,6,6.5,0,-1],[16.45,5.8,6,0,-1]])
  for(let i=0;i<4;i++){
    const y=8.65+1.6*i,z=13.6-1.97*i,x=(22+z*.29)*s
    sweep(silver,[[x-4.7,y-1.6,z-1,.15],[x-3.8,y-.4,z,.55],[x,y,z+.4,.58],[x+3.8,y-.4,z,.55],[x+4.7,y-1.6,z-1,.12]])
  }
  end()
}
// GLTFExporter uses the browser FileReader interface for binary buffers.
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend()
  }
}
const glb = await new GLTFExporter().parseAsync(root, {binary:true,trs:true})
await writeFile('public/models/built.glb',new Uint8Array(glb))
console.log('CG.',glb.byteLength,'bytes')
