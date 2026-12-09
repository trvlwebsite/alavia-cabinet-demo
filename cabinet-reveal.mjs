const animated = matchMedia('(prefers-reduced-motion: no-preference)');
function prepareReveals(){
  if(!animated.matches||!('IntersectionObserver' in window))return;
  // Keep the frame still; reveal the cabinet groups one at a time.
  const targets=[...document.querySelectorAll('.brand, .intro > *, .list-head, .request, .footer')];
  const order=new Map(targets.map((el,i)=>[el,i]));
  const restore=performance.getEntriesByType('navigation')[0]?.type==='back_forward'||scrollY>0;
  let anchor;
  try{if(location.hash)anchor=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{}
  let firstDelivery=true;
  const pending=new Set(targets);
  const delays=['reveal-delay-1','reveal-delay-2','reveal-delay-3'];
  const instantly=el=>{
    el.classList.remove('reveal-pending','reveal-enter',...delays);
    pending.delete(el);
    observer.unobserve(el);
  };
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting&&pending.has(entry.target))
      .sort((a,b)=>order.get(a.target)-order.get(b.target));
    const skip=firstDelivery&&(restore||!!location.hash);
    firstDelivery=false;
    visible.forEach(({target},index)=>{
      instantly(target);
      if(!skip&&!target.matches(':focus-within')&&animated.matches){
        if(index>0)target.classList.add(delays[Math.min(index,delays.length)-1]);
        target.classList.add('reveal-enter');
        target.addEventListener('animationend',()=>{
          target.classList.remove('reveal-enter',...delays);
        },{once:true});
      }
    });
  },{threshold:.01});
  // Deep links and restored history must be readable immediately.
  if(anchor)for(const el of targets)if(anchor.contains(el))pending.delete(el);
  const disable=()=>{
    observer.disconnect();
    for(const el of targets)instantly(el);
  };
  for(const el of pending)el.classList.add('reveal-pending');
  document.addEventListener('focusin',event=>{
    const group=event.target.closest('.reveal-pending,.reveal-enter');
    if(group)instantly(group);
  });
  animated.addEventListener('change',()=>{if(!animated.matches)disable();});
  addEventListener('pageshow',event=>{if(event.persisted)disable();});
  for(const el of pending)observer.observe(el);
}
prepareReveals();
