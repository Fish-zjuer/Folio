(function(root){'use strict';const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function progress(dx,index,width,count){const raw=index-dx/Math.max(1,width),edge=clamp(raw,0,count-1);return edge+(raw-edge)*.12;}
 function destination(index,dx,velocity,width,count,cancelled=false){if(cancelled)return index;const dir=dx<0?1:-1,forward=-velocity*dir,reach=Math.abs(dx),back=forward<=-.15&&reach<width*.5,passes=!back&&(reach>=Math.max(36,width*.12)||reach>=12&&forward>=.2);return clamp(index+(passes?dir:0),0,count-1);}
 function scrub(x,left,width,count){return clamp((x-left)/Math.max(1,width),0,1)*(count-1);}
 function visiblePages(value,current,count){return Array.from({length:count},(_,i)=>i).filter(i=>Math.abs(i-value)<1||i===current);}
 // Keep input tracking synchronous, but draw only the latest position per frame.
 // flush is needed before settling; cancel prevents an old gesture painting a new screen.
 function frameQueue(draw,request,cancel){let pending=null,frame=null;
  function run(){frame=null;const value=pending;pending=null;if(value!==null)draw(value);}
  return {push(value){pending=value;if(frame===null)frame=request(run);},flush(){if(frame===null)return false;cancel(frame);run();return true;},cancel(){if(frame!==null)cancel(frame);frame=null;pending=null;}};
 }
 function pages(entries,selected){if(!Array.isArray(selected))return entries.slice();const byId=new Map(entries.map(entry=>[entry[0],entry])),ids=[...new Set(selected.filter(id=>byId.has(id)))];if(!ids.includes('home')&&byId.has('home'))ids.unshift('home');let result=ids.map(id=>byId.get(id));if(result.length<2)result=entries.filter(([id])=>id==='home'||id==='workbench');return result.length>=2?result:entries.slice();}
 const api={progress,destination,scrub,visiblePages,frameQueue,pages};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FolioPageRailCore=api;})(typeof globalThis==='undefined'?this:globalThis);
