const chapters=[{"time": 0, "title": "Khách xem"}, {"time": 28.417, "title": "Lễ tân"}, {"time": 82.667, "title": "Hội viên"}, {"time": 117.0, "title": "PT"}, {"time": 164.083, "title": "Lớp nhóm"}, {"time": 185.792, "title": "Thay đổi gói"}, {"time": 211.292, "title": "Hồ sơ tập"}, {"time": 241.333, "title": "Thanh toán"}, {"time": 269.75, "title": "Quản lý"}, {"time": 309.375, "title": "Quản trị"}, {"time": 327.625, "title": "Bảo mật và phục hồi"}, {"time": 366.625, "title": "Tổng kết"}];
function render(){
  const section=document.getElementById("video-demo");
  const player=section?.querySelector("video");
  if(!player||section.querySelector(".nhip-chapters")) return;
  player.preload="metadata";
  const box=document.createElement("nav");
  box.className="nhip-chapters";
  box.setAttribute("aria-label","Mục lục video Nhịp Club");
  const title=document.createElement("h3");
  title.textContent="Mục lục video";
  const list=document.createElement("ol");
  let index=-1; let seekWanted;
  let active=document.createElement("span");
  active.className="nhip-chapters-count";active.textContent=chapters.length+" chương";
  const links=chapters.map((c,i)=>{
    const item=document.createElement("li");
    const button=document.createElement("button");
    button.type="button";
    const t=document.createElement("span");
    const s=Math.round(c.time);
    t.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
    const name=document.createElement("span");
    name.textContent=c.title;
    button.append(t,name);
    button.addEventListener("click",()=>{
      if(player.readyState>=1) player.currentTime=c.time;
      else {seekWanted=c.time;player.load()}
      setActive(i);
    });
    item.append(button);list.append(item);return button;
  });
  function setActive(i){
    if(i===index)return;
    if(index>=0)links[index].removeAttribute("aria-current");
    index=i;if(i>=0)links[i].setAttribute("aria-current","true");
  }
  const readTime=()=>{
    let j=0;
    while(j+1<chapters.length && player.currentTime+0.04>=chapters[j+1].time)j++;
    setActive(j);
  };
  player.addEventListener("loadedmetadata",()=>{
    if(seekWanted!==undefined){player.currentTime=seekWanted;seekWanted=undefined}readTime();
  });
  player.addEventListener("timeupdate",readTime);
  const prev=document.createElement("a");
  prev.href="/project-media/nhip-club-demo/Nhip-Club-Demo.mp4";
  prev.textContent="Xem bản tóm tắt 53 giây";
  prev.className="nhip-chapters-short";
  box.append(title,active,list,prev);
  section.append(box);readTime();
}
render();
new MutationObserver(render).observe(document.getElementById("app")||document.body,{childList:true,subtree:true});
