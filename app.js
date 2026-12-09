const $ = id => document.getElementById(id);
const official = 'https://deepmind.google/models/nano-banana/nano-banana-3/';
const groups = [...new Set(pages.map(p=>p.group))];
let page=0, slide=0;
function element(tag, text, cls) {
  const el=document.createElement(tag);
  if(text) el.textContent=text;
  if(cls) el.className=cls;
  return el;
}
function button(label,fn){const b=element('button',label);b.onclick=fn;return b}
function link(label,url,cls){const a=element('a',label,cls);a.href=url;a.target='_blank';a.rel='noopener';return a}
function pic(src,alt){const i=element('img');i.alt=alt;i.src=src;return i}
function go(p,s=0){location.hash='p'+(p+1)+'-'+(s+1)}
function openImage(src,title){$('large').src=src;$('large').alt=title;$('lighttitle').textContent=title;$('light').showModal()}
function mediaBox(m,p){
  const wrap=element('figure'), frame=element('div',null,'frame');
  const video=m.url.includes('.webm');
  let asset;
  if(video){asset=element('video');asset.controls=true;asset.playsInline=true;asset.preload='metadata';if(m.poster)asset.poster=m.poster;asset.src=m.url;frame.append(asset)}
  else{asset=pic(m.url,m.label);const zoom=button('',()=>openImage(m.url,m.label));zoom.setAttribute('aria-label','放大'+m.label);zoom.append(asset);frame.append(zoom)}
  asset.addEventListener('error',()=>{const msg=element('div','媒體無法載入。','error');msg.append(link('開啟官方素材 ↗',m.url));frame.append(msg)},{once:true});
  wrap.append(frame);
  if(m.compare){const layer=pic(m.compare,'解析度對照圖');layer.className='overlay';const range=element('input');range.type='range';range.className='compare';range.setAttribute('aria-label','調整解析度比較分隔線');range.oninput=()=>layer.style.clipPath='inset(0 '+(100-range.value)+'% 0 0)';range.oninput();frame.append(layer);wrap.append(range)}
  const cap=element('figcaption',null,'caption');cap.append(element('span',m.label),element('span',video?'官方影片':m.compare?'拖動比較':'點圖放大 ↗'));wrap.append(cap);
  if(m.refs?.length){const d=element('details');d.append(element('summary','輸入參考圖（'+m.refs.length+'）'));const grid=element('div',null,'refs');m.refs.forEach((url,i)=>{const label=m.label+' 參考圖 '+(i+1);const b=button('',()=>openImage(url,label));b.append(pic(url,label));grid.append(b)});d.append(grid);wrap.append(d)}
  return wrap;
}
function render(){
  const hash=location.hash.match(/^#p(\d+)-(\d+)$/);
  page=hash?Math.max(0,Math.min(pages.length-1,Number(hash[1])-1)):0;
  const p=pages[page];slide=hash?Math.max(0,Math.min(p.media.length-1,Number(hash[2])-1)):0;
  const sheet=$('sheet');sheet.replaceChildren();sheet.className=p.cover?'cover':'';
  const body=p.cover?element('div',null,'inside'):sheet;if(p.cover)sheet.append(body);
  body.append(element('div','FIELD GUIDE　／　'+p.group,'eyebrow'));
  const title=element('h1',p.title);body.append(title);
  if(p.cover){title.replaceChildren(document.createTextNode('Nano'),element('br'),element('em','Banana 3'));body.append(element('p',p.note));const f=element('figure');f.append(pic(p.media[0].url,'陽光穿過水杯，照亮水面上下錯位的黃色鉛筆'),element('small','圖 01　／　折射實驗　·　Google DeepMind'));sheet.append(f)}
  else{
    if(p.media.length>1){const sel=element('select',null,'picker');sel.setAttribute('aria-label','選擇本節範例');p.media.forEach((m,i)=>sel.add(new Option((i+1)+' / '+p.media.length+'　'+m.label,i)));sel.value=slide;sel.onchange=()=>go(page,Number(sel.value));body.append(sel)}
    if(p.media.length)body.append(mediaBox(p.media[slide],p));
    body.append(element('p',p.media[slide]?.note || p.note));
    if(p.links){const row=element('div',null,'links');p.links.forEach(([t,u])=>row.append(link(t+' ↗',u)));body.append(row)}
    body.append(link('來源　Google DeepMind ↗',official+'#'+p.anchor,'source'))
  }
  $('count').textContent=String(page+1).padStart(2,'0')+' / '+pages.length;
  $('status').textContent=p.group+((p.media.length>1)?'　'+(slide+1)+' / '+p.media.length:'');
  $('prev').disabled=page===0&&slide===0;
  $('next').textContent=p.cover?'開始導覽 →':slide<p.media.length-1?'下一個範例 →':page===pages.length-1?'回到封面 ↺':'下一節 →';
  $('progress').style.width=(page+1)/pages.length*100+'%';
  [...$('rail').children].forEach((b,i)=>b.classList.toggle('active',groups[i]===p.group));
  sheet.scrollTop=0;
}
function advance(){if(slide<pages[page].media.length-1)go(page,slide+1);else go((page+1)%pages.length)}
function back(){if(slide)go(page,slide-1);else if(page)go(page-1,Math.max(0,pages[page-1].media.length-1))}
groups.forEach((g,i)=>{const b=button('',()=>go(pages.findIndex(p=>p.group===g)));b.append(element('b',String(i+1).padStart(2,'0')),document.createTextNode(g));$('rail').append(b);$('topics').append(element('h3',g));pages.forEach((p,j)=>{if(p.group===g)$('topics').append(button(p.title,()=>{$('drawer').close();go(j)}))})});
$('menu').onclick=()=>$('drawer').showModal();document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());$('next').onclick=advance;$('prev').onclick=back;
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.target.matches('input,select,video'))return;if(e.key==='ArrowRight')advance();if(e.key==='ArrowLeft')back()});
window.addEventListener('hashchange',render);render();
