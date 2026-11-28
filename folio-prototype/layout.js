/* 功能菜单：设置并入学业工具格子的最后一格，整套图标按含义重画、互不重复。
   需在页面脚本之后加载。 */
(()=>{
  "use strict";
  const tools=document.getElementById("study-menu"),open=document.getElementById("open-settings");
  if(tools&&open){const item=document.createElement("li");item.append(open);tools.append(item);}

  // 同一套画法：24 格、线条图形、圆角端点。按菜单上的名称对应。
  const icons={
    "首页":'<path d="M4 10.5 12 4l8 6.5v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="M9.5 20.5V16a2.5 2.5 0 0 1 5 0v4.5"/>',
    "对话历史":'<path d="M6 4.5h12A2.5 2.5 0 0 1 20.5 7v7.5A2.5 2.5 0 0 1 18 17h-7l-5.5 3.5V17a2.5 2.5 0 0 1-2-2.5V7A2.5 2.5 0 0 1 6 4.5Z"/><path d="M8 9h8M8 12.5h5"/>',
    "关系网":'<circle cx="12" cy="5.5" r="2.5"/><circle cx="5.5" cy="18" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="m10.8 7.7-4.1 8.1m6.5-8.1 4.1 8.1M8 18h8"/>',
    "工作台":'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><circle cx="17" cy="7" r="3.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    "日程":'<circle cx="6" cy="6.5" r="2.5"/><circle cx="6" cy="17.5" r="2.5"/><path d="M6 9v6M12 6.5h8.5M12 17.5h5.5"/>',
    "待办":'<path d="m3.5 6.5 2 2 3.5-4M3.5 16.5l2 2 3.5-4M12.5 7h8M12.5 17h8"/>',
    "学业":'<path d="M2.5 9.5 12 5l9.5 4.5L12 14Z"/><path d="M6.5 11.8V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.2M21.5 9.5V15"/>',
    "课程笔记":'<rect x="5.5" y="3.5" width="14" height="17" rx="2.5"/><path d="M3.5 8h4M3.5 12h4M3.5 16h4M11 8.5h5M11 12h3"/>',
    "课表":'<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M3.5 9h17M9.2 9v11M14.8 9v11M9.2 14.5h5.6"/>',
    "课程":'<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5V20"/>',
    "考试":'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.8h5M12 3v3M18 7l1.5-1.5"/>',
    "成绩":'<path d="M3.5 20.5h17"/><rect x="5" y="12.5" width="3.4" height="5" rx="1"/><rect x="10.3" y="8" width="3.4" height="9.5" rx="1"/><rect x="15.6" y="3.5" width="3.4" height="14" rx="1"/>',
    "目标":'<path d="M19.5 10.2a8 8 0 1 1-5.7-5.7"/><path d="M15.2 11.6a3.8 3.8 0 1 1-2.8-2.8M11.5 12.5 17 7M16.5 4.5v3h3L22 5h-3V2Z"/>',
    "作业":'<path d="M11 20.5H6.5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V8M8 8h6M8 11.5h3"/><path d="m13 20.5.6-3.2 5.4-5.4a1.84 1.84 0 0 1 2.6 2.6l-5.4 5.4Z"/>',
    "设置":'<path d="M4 7h9M18.4 7H20M4 17h1.6M11 17h9"/><circle cx="15.7" cy="7" r="2.7"/><circle cx="8.3" cy="17" r="2.7"/>'
  };
  document.querySelectorAll("#function-menu .menu-entry").forEach(button=>{
    const svg=button.querySelector("svg"),name=button.querySelector("span")?.textContent.trim();
    if(svg&&icons[name]){svg.innerHTML=icons[name];svg.dataset.icon=name;}
  });
})();
