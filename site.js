const views={
 home:['Monolith Home showing Quick Play and installed instances','Switch instances or join a pinned server from Home.'],
 instances:['Version cards and a Fabric loader selector','Choose a Java release and mod loader for each instance.'],
 capes:['Steve in a 3D cape preview beside the cape gallery','Preview a cape on your character or switch to elytra wings.']
}
const shot=document.querySelector('#shot')
document.querySelectorAll('.tabs button').forEach(button=>{
 button.addEventListener('click',()=>{
  const page=button.dataset.page
  document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  document.querySelector('#zoom').href=shot.src=page+'.jpg'
  shot.alt=views[page][0]
  document.querySelector('figcaption').textContent=views[page][1]
 })
})
// A stepped valley with a different horizon at each depth.
const sky=document.querySelector('#sky')
function landscape(){
 const w=sky.width=Math.ceil(sky.clientWidth/4),h=sky.height=Math.ceil(sky.clientHeight/4)
 const ctx=sky.getContext('2d')
 let seed=391
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const glow=ctx.createLinearGradient(0,0,0,h)
 for(const [at,color] of [[0,'#0b1014'],[.33,'#10272c'],[.54,'#245650'],[.72,'#78c7a2'],[1,'#0b0f13']])glow.addColorStop(at,color)
 ctx.fillStyle=glow
 ctx.fillRect(0,0,w,h)
 for(let i=0;i<w*.7;i++){
  const x=random(),y=random()*.6
  if(x>.2&&x<.8&&y<.45)continue
  ctx.fillStyle='rgba(200,255,234,'+random()*.55+')'
  ctx.fillRect(Math.floor(x*w),Math.floor(y*h),1,1)
 }
 function pine(x,y,n){
  ctx.fillRect(x,y-n,1,n+1)
  for(let i=2;i<n-2;i++){
   const r=Math.floor(i*.24*(1+(i%4)*.1))
   ctx.fillRect(x-r,y-n+i,2*r+1,1)
  }
 }
 ;['#245253','#193e41','#123133','#0c2327','#0b181d','#0b0f13'].forEach((color,j)=>{
  ctx.fillStyle=color
  for(let x=0;x<w;x++){
   const t=x/w,side=Math.abs(t-.5)*2
   const ridge=.71+j*.065-side*(.28+.07*Math.sin(t*21+j))+.038*Math.cos(t*33-j*1.6)+.02*Math.sin(t*65+j)
   const y=Math.floor(h*ridge+random()*1.5)
   ctx.fillRect(x,y,1,h-y)
   if(j>1&&random()<.29)pine(x,y,Math.round((random()+.5)*j*3))
  }
 })
 const shade=ctx.createLinearGradient(0,h*.64,0,h)
 shade.addColorStop(0,'#0b0f1300')
 shade.addColorStop(1,'#0b0f13')
 ctx.fillStyle=shade
 ctx.fillRect(0,0,w,h)
}
new ResizeObserver(landscape).observe(sky)
landscape()
