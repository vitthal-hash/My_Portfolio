
const all=s=>document.querySelectorAll(s),fan=document.querySelector('.fan');
if(fan)addEventListener('scroll',()=>{if(!matchMedia('(prefers-reduced-motion:reduce)').matches)fan.style.setProperty('--s',Math.min(1,scrollY/500))},{passive:true});
all('figure:has(.main)').forEach(f=>{const m=f.querySelector('.main'),b=f.querySelectorAll('button');b[0].setAttribute('aria-current','true');b.forEach(x=>x.onclick=()=>{b.forEach(y=>y.removeAttribute('aria-current'));x.setAttribute('aria-current','true');m.src=x.firstChild.src})});
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));all('.r').forEach(e=>io.observe(e));

const role=document.getElementById('role'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(role&&!still){const R=['Full-Stack Developer','Website Designer','Web App Builder','Mobile App Developer'];let i=0;setInterval(()=>{role.classList.add('flip');setTimeout(()=>{role.textContent=R[++i%R.length];role.classList.remove('flip')},350)},2600)}
all('.door').forEach(d=>d.onclick=e=>{if(still||e.ctrlKey||e.metaKey)return;e.preventDefault();d.classList.add('open');setTimeout(()=>location.href=d.href,700)});
addEventListener('pageshow',()=>all('.door').forEach(d=>d.classList.remove('open')));
const me=document.querySelector('.me');
if(me&&!still){me.onpointermove=e=>{const r=me.getBoundingClientRect();me.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*8}deg)`};me.onpointerleave=()=>me.style.transform=''}
if(!still){const see=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.animate([{opacity:0,transform:'translateY(40px)'},{opacity:1,transform:'none'}],{duration:700,easing:'ease-out'});see.unobserve(x.target)}}),{threshold:.15});all('.door,.tile,.facts>div,article').forEach(e=>see.observe(e))}

// Click an image to see it full size; click again or press Esc to close
const viewer=document.createElement('dialog'),big=new Image();
viewer.className='viewer';viewer.setAttribute('aria-label','Full size image');viewer.append(big);document.body.append(viewer);
viewer.onclick=()=>viewer.close();
all('.main,.tile>img,.ab img,.shots img').forEach(i=>{
  i.classList.add('zoom');i.tabIndex=0;i.setAttribute('role','button');
  const open=()=>{big.src=i.src;big.alt=i.alt;viewer.showModal()};
  i.onclick=open;
  i.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
});
