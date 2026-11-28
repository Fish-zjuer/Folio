/* 手势只认一次输入流：触屏走 TouchEvent，鼠标和笔走 PointerEvent。 */
(function(root){
  "use strict";
  const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
  function axis(dx,dy,threshold=8,bias=null){
    const x=Math.abs(dx),y=Math.abs(dy);
    if(Math.max(x,y)<threshold)return null;
    // 只认横滑的区域放宽到约 51°：随手斜着划也算翻页，明显偏竖才交还给滚动。
    if(bias==="x")return x>=y*.8?"x":"y";
    if(x>y*1.15)return "x";
    if(y>x*1.15)return "y";
    return Math.max(x,y)>=24?(x>y?"x":"y"):null;
  }
  function pageOffset(dx,index,width){return clamp(dx,-width*(1-index),width*index);}
  function destination(index,dx,velocity,width,cancelled=false,options={}){
    if(cancelled||width<=0)return index;
    const direction=index===0?-1:1;
    if(dx*direction<=0)return index;
    const minDistance=options.minDistance??36,ratio=options.distanceRatio??.12;
    const flickDistance=options.flickDistance??12,flickVelocity=options.flickVelocity??.2;
    // 松手前明显往回拉，表示改主意了。
    if(velocity*direction<=-.15&&Math.abs(dx)<width*.5)return index;
    const dragged=Math.abs(dx)>=Math.max(minDistance,width*ratio);
    const flick=Math.abs(dx)>=flickDistance&&velocity*direction>=flickVelocity;
    return dragged||flick?1-index:index;
  }
  function bind(surface,options){
    let active=null;const listeners=[];const on=(target,...args)=>{target.addEventListener(...args);listeners.push(()=>target.removeEventListener(...args));};
    const now=()=>performance.now();
    // locate 把内嵌页面里的坐标换到外层；hub 是接收鼠标移动的窗口。
    const where=point=>options.locate?options.locate(point):point,hub=options.hub||root;
    function start(event,raw,source){
      if(active||options.enabled?.()===false||options.ignore?.(event.target,event))return;
      const point=where(raw),extra=options.start?.(event,point);if(extra===false)return;
      const time=event.timeStamp||now();
      active={id:raw.identifier??raw.pointerId,source,x:point.clientX,y:point.clientY,dx:0,dy:0,axis:null,startTime:time,samples:[{x:point.clientX,y:point.clientY,time}],extra};
    }
    function move(event,raw){
      const item=active;if(!item)return;
      const point=where(raw);item.dx=point.clientX-item.x;item.dy=point.clientY-item.y;
      if(!item.axis){
        // 浏览器已经开始原生滚动时不再抢手势。
        if(event.cancelable===false){active=null;return;}
        const locked=axis(item.dx,item.dy,8,options.axis==="x"?"x":null);if(!locked)return;
        if(options.axis&&options.axis!=="both"&&options.axis!==locked||options.allowAxis?.(locked)===false){active=null;return;}
        item.axis=locked;
      }
      if(event.cancelable)event.preventDefault();
      // 用事件本身的时间算速度：主线程忙、事件扎堆处理时，快划不会被算慢。
      const time=event.timeStamp||now();item.samples.push({x:point.clientX,y:point.clientY,time});
      item.samples=item.samples.filter(sample=>time-sample.time<=100);
      options.move?.(item,event);
    }
    function end(event,raw,cancelled=false){
      const item=active;if(!item)return;active=null;
      if(raw){const point=where(raw);item.dx=point.clientX-item.x;item.dy=point.clientY-item.y;}
      if(!item.axis)return;
      const first=item.samples[0],last=item.samples.at(-1),elapsed=first&&last?last.time-first.time:0;
      item.velocityX=elapsed>=10?(last.x-first.x)/elapsed:0;
      item.velocityY=elapsed>=10?(last.y-first.y)/elapsed:0;
      options.end?.(item,event,cancelled);
    }
    on(surface,"touchstart",event=>{if(event.touches.length===1)start(event,event.touches[0],"touch");else if(active?.source==="touch")end(event,null,true);},{passive:true});
    on(surface,"touchmove",event=>{if(active?.source!=="touch")return;const point=[...event.touches].find(p=>p.identifier===active.id);if(point)move(event,point);else end(event,null,true);},{passive:false});
    on(surface,"touchend",event=>{if(active?.source!=="touch")return;const point=[...event.changedTouches].find(p=>p.identifier===active.id);if(point)end(event,point);},{passive:true});
    on(surface,"touchcancel",event=>{if(active?.source==="touch")end(event,null,true);},{passive:true});
    on(surface,"pointerdown",event=>{if(event.pointerType!=="touch"&&event.isPrimary&&event.button===0)start(event,event,"pointer");});
    on(hub,"pointermove",event=>{if(active?.source==="pointer"&&active.id===event.pointerId)move(event,event);},{passive:false});
    on(hub,"pointerup",event=>{if(active?.source==="pointer"&&active.id===event.pointerId)end(event,event);});
    on(hub,"pointercancel",event=>{if(active?.source==="pointer"&&active.id===event.pointerId)end(event,event,true);});
    return {cancel(){if(active)end({},null,true);},destroy(){if(active)end({},null,true);for(const off of listeners.splice(0))off();},get active(){return active;}};
  }
  const api={axis,pageOffset,destination,bind};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.FolioGesture=api;
})(typeof globalThis==="undefined"?this:globalThis);
