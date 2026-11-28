/* 地址放不下时单行滚动：停 1.5 秒，按约 18px/秒滚到末尾，再停 1.5 秒回到开头。
   节奏与作业热力图的课程名一致。系统减少动态效果时改为换行显示全文。 */
(()=>{
  "use strict";
  // 所有“地点 / 教室”文本；新页面只需在这里补一个选择器
  const TARGETS=[".course-room",".timetable-course-room",".schedule-event-meta",".course-meeting-room > span",".exam-card-room > span",".course-session-room",".home-week-room"].join(",");
  const PAUSE=1500,SPEED=18,running=new WeakMap();
  const motion=matchMedia("(prefers-reduced-motion: reduce)");

  function stop(host){running.get(host)?.cancel();running.delete(host);}
  function measure(host){
    const text=host.firstElementChild;if(!text?.classList.contains("marquee-text"))return;
    stop(host);host.classList.remove("is-overflowing");
    if(motion.matches||!host.clientWidth)return;
    const overflow=Math.ceil(text.getBoundingClientRect().width-host.clientWidth);
    if(overflow<=1)return;
    host.classList.add("is-overflowing");
    const travel=overflow/SPEED*1000,total=PAUSE*2+travel;
    running.set(host,text.animate([
      {transform:"translateX(0)",offset:0},
      {transform:"translateX(0)",offset:PAUSE/total},
      {transform:`translateX(${-overflow}px)`,offset:(PAUSE+travel)/total},
      {transform:`translateX(${-overflow}px)`,offset:1}
    ],{duration:total,iterations:Infinity}));
  }
  // 只让看得见的文本滚动；重新进入视野时从开头开始
  const visible=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)measure(entry.target);else stop(entry.target);}));
  const resized=new ResizeObserver(entries=>entries.forEach(entry=>measure(entry.target)));

  function wrap(host){
    const first=host.firstElementChild;
    if(host.childNodes.length===1&&first?.classList.contains("marquee-text"))return false;
    const text=document.createElement("span");text.className="marquee-text";text.append(...host.childNodes);host.append(text);return true;
  }
  function enhance(host){
    const known=host.classList.contains("marquee");
    if(!wrap(host)&&known)return;
    host.classList.add("marquee");
    if(!known){visible.observe(host);resized.observe(host);}
    requestAnimationFrame(()=>measure(host));
  }
  function scan(root){
    if(root.matches?.(TARGETS))enhance(root);
    root.querySelectorAll?.(TARGETS).forEach(enhance);
  }
  const phone=document.querySelector(".phone");if(!phone)return;
  scan(phone);
  new MutationObserver(records=>{
    for(const record of records){
      const host=record.target.closest?.(".marquee")||(record.target.matches?.(TARGETS)?record.target:null);
      if(host)enhance(host);
      record.addedNodes.forEach(node=>{if(node.nodeType===1&&!node.classList.contains("marquee-text"))scan(node);});
    }
  }).observe(phone,{childList:true,subtree:true});
  motion.addEventListener("change",()=>phone.querySelectorAll(".marquee").forEach(measure));
  document.fonts?.ready.then(()=>phone.querySelectorAll(".marquee").forEach(measure));
})();
