(() => {
'use strict';
const D=window.DIGIFLY, page=document.body.dataset.page, base=['ep27','log','hollow'].includes(page)?'../':'', KEY='digifly_v3';
const discoveries=['schedule','note','eye','still','guest'];
function pixelFilter(id,size,original,pixelated){
  return `<filter id="${id}" x="0" y="0" width="100%" height="100%" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feFlood x="0" y="0" width="1" height="1" flood-color="white" result="dot"/>
    <feComposite in="dot" in2="dot" operator="over" x="0" y="0" width="${size}" height="${size}"/>
    <feTile result="grid"/>
    <feComposite in="SourceGraphic" in2="grid" operator="in"/>
    <feMorphology operator="dilate" radius="1" result="pixels"/>
    <feComposite in="SourceGraphic" in2="pixels" operator="arithmetic" k2="${original}" k3="${pixelated}"/>
  </filter>`;
}
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute"><defs>${pixelFilter('shrine-resolution',2,.7,.3)}${pixelFilter('shrine-resolution-degraded',3,.62,.38)}</defs></svg>`);
const fresh=()=>({version:3,state:'clean',seen:[],visits:15,counterVersion:1,number:15,pages:{},entries:[],guestIntro:null,guestReplyCount:0,episode:false,transcript:false,log:false,ended:false,motion:'on',sound:false});
let state=fresh(),storage=true;
try{let saved=JSON.parse(localStorage.getItem(KEY));if(saved&&saved.version===3){state={...state,...saved};if(!Array.isArray(state.seen)||!Array.isArray(state.entries)||!state.pages||typeof state.pages!=='object')state=fresh();state.entries=state.entries.filter(e=>e&&typeof e.name==='string'&&typeof e.message==='string').slice(0,50);state.visits=saved.counterVersion===1&&Number.isSafeInteger(state.visits)?Math.max(15,state.visits):15;state.counterVersion=1;state.state=['clean','flicker','rot','hollow'].includes(state.state)?state.state:'clean';}}catch{storage=false;}
const ordered=[];for(const id of state.seen){if(id===discoveries[ordered.length])ordered.push(id);}state.seen=ordered;
state.episode=state.seen.includes('guest')&&state.episode===true;
state.transcript=state.episode&&state.transcript===true;
state.log=state.transcript&&state.log===true;
state.ended=state.log&&state.ended===true;
state.state=state.log&&state.state==='hollow'?'hollow':state.transcript?'rot':state.seen.includes('guest')?'flicker':'clean';
const has=id=>state.seen.includes(id);
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storage=false;}}
function url(n){return base+n+'.html';}
function link(n,label,cls='btn'){return `<a class="${cls}" href="${url(n)}">${label}</a>`;}
function asset(path,label,cls=''){return `<div class="asset ${cls}"><span>${esc(label)}</span><img src="${base+path}" alt="${esc(label)}" data-optional-image></div>`;}
function hydrateImages(){document.querySelectorAll('[data-optional-image]').forEach(img=>{const hide=()=>{img.hidden=true;};img.addEventListener('error',hide);img.addEventListener('load',()=>{img.previousElementSibling.hidden=true;});if(img.complete){if(!img.naturalWidth)hide();else img.previousElementSibling.hidden=true;}});}
state.pages[page]=(Number(state.pages[page])||0)+1;save();
const nav=[['index','HOME'],['about','ABOUT'],['characters','CHARACTERS'],['media','MEDIA'],['downloads','DOWNLOADS'],['guestbook','GUESTBOOK'],['webring','WEB RING'],['links','EMAIL']];
const footer=`<footer class="footer">© 2002 DIGIFLY FAN SHRINE · made with Notepad<br>${link('index','home','')} · ${link('guestbook','sign my guestbook','')} · <a href="#top">back to top ↑</a><br>DigiFly is © Studio Papilio. this is a fan site.<details><summary>Experience controls / help</summary><p>This is a fictional horror demo. Guestbook messages and progress stay in this browser. Nothing is sent to a webmaster. No real visitor tracking.</p><button class="btn" id="hint">Give me a hint</button><button class="btn" id="motion">Motion: ${state.motion}</button><button class="btn" id="reset">Restart experience</button><p class="tiny">Your device’s reduced-motion setting also disables visual animations, even when motion is on.</p><p id="hintText" role="status"></p></details></footer>`;
function shell(content){return `<div class="page" id="top"><header class="banner"><div class="logo" aria-hidden="true">⍓</div><h1>DIGIFLY FAN SHRINE</h1><div class="tag">~ the unofficial home of DigiFly since 2001 ~</div><div class="updated">last updated: <span id="lastUpdated">09/27/02</span> · <span class="blink">●</span> online</div><button class="banner-pixel" id="bannerPixel" aria-label="Inspect the stray banner pixel" title="A loose pixel?"></button></header><div class="marquee"><span id="marquee">★ welcome to my DigiFly shrine!! ★ new fanart added 09/27 ★ sign the guestbook!! ★ thanks for stopping by!! ★</span></div><nav class="nav" aria-label="Main navigation">${nav.map(([n,t])=>link(n,t,'btn'+(page===n?' current':''))).join('')}<a class="btn" id="navEp27" href="${url('hidden/ep27')}" hidden>EP.27</a></nav><div class="layout"><aside class="sidebar"><div class="box">you are visitor number<br><span class="counter" id="counter"></span><br>thank you for visiting!!</div><div class="box"><span class="badge">⚒ UNDER CONSTRUCTION</span><p>there is always more to add!</p></div><div class="box"><b>DIGIFLY WEB RING</b><br>${link('webring','« prev | next »','')}</div><div class="box"><span class="badge">★ SMALL WEB AWARD ★<br>2002</span></div><div class="box">1999 · 26 episodes<br>Studio Papilio<hr>best viewed in<br>800 × 600<br>Internet Explorer</div></aside><main class="main" id="main" tabindex="-1">${content}</main></div>${footer}</div><p class="storage-warning" id="storageWarning" hidden>Browser storage is unavailable. Progress may not survive navigation. Enable local storage or open this site in a normal browser window.</p><dialog id="noticeDialog"><h2>Message from the page</h2><p id="noticeText"></p><button class="btn" id="closeNotice">Close</button></dialog>`;}
function notice(text){$('#noticeText').textContent=text;$('#noticeDialog').showModal();}
function mailAudio(){
  try{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    const ctx=new AC(),len=ctx.sampleRate*3,buf=ctx.createBuffer(2,len,ctx.sampleRate);
    for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);let env=0,hold=0;for(let i=0;i<len;i++){
      if(Math.random()<.0009){env=.5+Math.random()*.5;hold=Math.random()<.5?-1:1;}
      env*=.9;d[i]=(Math.random()*2-1)*.1+hold*env*(Math.random()*2-1)+(Math.random()<.0003?(Math.random()*2-1):0);}}
    const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;
    const hp=ctx.createBiquadFilter();hp.type='highpass';hp.frequency.value=900;
    const gain=ctx.createGain();gain.gain.value=0;
    const comp=ctx.createDynamicsCompressor();
    const drone=[41,43.6].map(f=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sawtooth';o.frequency.value=f;g.gain.value=.05;o.connect(g).connect(comp);o.start();return o;});
    src.connect(hp).connect(gain).connect(comp).connect(ctx.destination);src.start();
    return{
      ctx,gain,
      jitter(ms){const t0=ctx.currentTime;for(let t=0;t<ms/1000;t+=.07)gain.gain.setValueAtTime(.12+Math.random()*.3,t0+t);},
      swell(){gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setValueAtTime(gain.gain.value,ctx.currentTime);gain.gain.linearRampToValueAtTime(.6,ctx.currentTime+.4);drone.forEach(o=>o.detune.linearRampToValueAtTime(-60,ctx.currentTime+6));}
    };
  }catch{return null;}
}
function implodeMail(instant){
  const snd=mailAudio();if(snd){if(snd.ctx.state==="suspended"){const wake=()=>snd.ctx.resume();["pointerdown","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,wake,{once:true}));}if(!instant)snd.jitter(1900);}state.mailCorrupt=true;save();
  const main=$('#main')||$('.main'),marks='\u0300\u0301\u0302\u0303\u0305\u0308\u030a\u0311\u0315\u031b\u0323\u0324\u0326\u0330\u0334\u0335\u0336\u0337\u0338\u033f\u0346\u034f\u0358',noise='█▓▒░▚▞▙▟◢◣⍓⍵¦¤§Ж҉ӂ҈';
  const junk=n=>Array.from({length:n},()=>{let c=noise[Math.random()*noise.length|0];for(let k=Math.random()*6|0;k>0;k--)c+=marks[Math.random()*marks.length|0];return c;}).join('');
  const scrawl=['d̶o̶n̶t̶ send it','he is n▓t here','i read it a▓ you typed','▓▓ the line is open','there is no one to s—','let me in','l̶e̶t̶ ̶m̶e̶ ̶i̶n̶ LET ME','i am the one you are wri'];
  const finish=()=>{if(snd)snd.swell();main.innerHTML=`<div class="mail-implode" aria-live="assertive"><div class="mail-junk" aria-hidden="true">${Array.from({length:14},()=>`<p>${junk(60)}</p>`).join('')}</div><div class="mail-scrawl"><p class="tiny">(letter not saved)</p>${scrawl.map(s=>`<p>${esc(s)}</p>`).join('')}</div></div>`;};
  if(instant||state.motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return;}
  main.classList.add('imploding');setTimeout(()=>{main.classList.remove('imploding');finish();},2000);
}
function apply(){window.DigiFlyAudio.sync(state.state);document.documentElement.dataset.state=state.state;document.documentElement.dataset.motion=state.motion;document.documentElement.dataset.grain=has('note')?'on':'off';const ep=$('#navEp27');if(ep)ep.hidden=!has('guest');const note=$('#aboutClue');if(note)note.hidden=!has('schedule');const eye=$('#eyeClue');if(eye)eye.hidden=!has('note');const pixel=$('#bannerPixel');if(pixel)pixel.hidden=!has('guest');const count=$('#counter');if(count)count.textContent=String(page==='ep27'?27:state.visits).padStart(5,'0');const mar=$('#marquee');if(mar&&state.state!=='clean')mar.textContent=state.state==='flicker'?'★ thank you for remembering ★ there were twenty-six episodes ★ there were twenty-seven episodes ★':'★ please keep this window open ★ someone is still here ★';if($('#storageWarning'))$('#storageWarning').hidden=storage;}
function anomaly(id){if(id===discoveries[state.seen.length]){state.seen.push(id);if(id==='guest'&&state.state==='clean')state.state='flicker';save();apply();} }
function progress(){if(state.episode&&state.transcript&&state.state!=='hollow')state.state='rot';save();apply();const forward=$('#logLink');if(forward)forward.hidden=!(state.episode&&state.transcript);}
function download(name,text,type='text/plain'){const blob=new Blob([text],{type}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);}
const contents={
index:()=>`<h2>welcome to my little corner of the web!!</h2><p>Hi! I’m <b>KAI</b>, and this is my shrine to <b>DigiFly</b>. It only had 26 episodes and was on at a really bad time, so I dont know many other people who saw it. I used to tape it after school.</p><p>Have a look around, and please sign the guestbook if you remember the show too!</p>${asset(D.images.feature,'Ami & Mono — featured shrine artwork','feature')}<div class="news"><p><b>NEWS 09/27/02:</b> New fanart in the media room!! I think I fixed the wallpaper download too.</p><p><b>NEWS 08/14/02:</b> Fifteen visitors!! Thanks everyone :)</p><p><b>NEWS 06/01/02:</b> The web ring is finally connected. Please sign the guestbook before you go!</p></div><p>${link('about','Start here: what is DigiFly?','')} · ${link('guestbook','Leave a little hello','')}</p><div class="notice">A note for tape collectors: <button class="btn" id="homeClue">check the broadcast schedule</button><p id="homeClueText" hidden>26 episodes listed. One extra slot: 03:17 — programme information unavailable.</p></div>`,
about:()=>`<h2>about DigiFly</h2><p><b>DigiFly</b> aired in 1999 and was made by Studio Papilio. It’s about a group of kids who find creatures travelling through the town’s telephone lines. There were 26 episodes, but I never found out why it ended.</p><h2>the story</h2><p>Ami’s broken radio starts answering her, and that’s how she meets Mono, a DigiFly with a damaged wing. She and her friends Ken and Sora follow the calls to an old telephone exchange on the edge of town.</p><p>Along the way they meet people everyone else has forgotten and promise not to forget them too. Some episodes are alot sadder than I remembered.</p><h2>why I made this page</h2><p>I used to watch it after school with the volume turned down so nobody would tell me to do my homework. My tapes are getting fuzzy, so I wanted to write down what I remember.</p><p>If you have a tape of the final broadcast, please get in touch. Mine runs six minutes longer than the episode guide says it should.</p><button class="btn" id="aboutClue">kai's secret note : P</button><p class="notice" id="aboutClueText" hidden>“I copied the credits exactly. Why is my name in them?”</p>`,
characters:()=>`<h2>meet the cast</h2><p>Here are the characters I remember best. I’ll add more when I get a chance! ^^</p><p class="tiny ami-note">* Ami’s picture isn’t working : {. i tried to put it in and it won’t load. If anyone can find one that does please send it to the site!</p><div class="card-grid">${D.characters.map(([name,bio],i)=>`<article class="card ${i===5?'hollow-card':''} ${state.episode&&state.transcript&&(i===0||i===2)?'departed':''}"><div class="portrait-wrap">${i===0?'<div class="asset portrait ami-slot" role="img" aria-label="AMI (image unavailable)"><span class="ami-glyph" aria-hidden="true">⍓</span></div>':asset(D.images.characters[i],state.episode&&state.transcript&&i===2?'[ left the frame ]':name,'portrait')}</div>${i===3?'<button class="btn" id="eyeClue" aria-label="Inspect Sora’s eye">Sora’s eye <span id="pupil">●</span></button>':''}<b>${name}</b><p>${bio}</p></article>`).join('')}</div><p class="notice" id="eyeText" hidden>She was looking at the window. Now she’s looking through it.</p>`,
media:()=>`<h2>the media room</h2><p>Some stills from my tapes and pictures other fans sent me. Click a thumbnail to see it bigger. Please credit the shrine if your using anything!</p><label>Show <select id="galleryFilter"><option value="all">Everything</option><option value="stills">Episode stills & title cards</option><option value="fanart">Fanart</option></select></label><div class="thumb-grid" id="galleryGrid">${D.gallery.map((title,i)=>`<button class="gallery-button" data-gallery="${i}" data-kind="${i<8?'stills':'fanart'}">${asset(D.images.gallery[i],title)}<small>${esc(title)}</small></button>`).join('')}</div><dialog id="lightbox"><div class="dialog-controls"><button class="btn" id="prevImage">← Previous</button><button class="btn" id="nextImage">Next →</button><button class="btn" id="closeImage">Close ×</button></div><h2 id="imageTitle"></h2><div id="largeImage"></div><p id="imageCaption"></p></dialog>`,
downloads:()=>`<h2>downloads</h2><p>A few little things for your desktop. Please read the included note before re-uploading!</p><div class="dl-row"><div><b>01. Shrine README</b><p>TXT · a note from KAI</p></div><button class="btn" data-download="readme">DOWNLOAD</button></div><div class="dl-row"><div><b>02. Telephone-line theme</b><p>MID · original 16-note melody</p></div><a class="btn" href="${base}assets/files/digifly-theme.mid" download>DOWNLOAD</a></div><div class="dl-row"><div><b>03. wallpaper_1280.zip</b><p>ZIP · 1280 × 1024 · repaired 09/27</p></div>${link('404','DOWNLOAD')}</div><div class="dl-row"><div><b>04. DigiFly desktop glyph</b><p>PNG · 256 × 256 ⍓ emblem</p></div><a class="btn" href="${base}assets/files/digifly-glyph.png" download>DOWNLOAD</a></div><p class="notice">If a file is missing, try the recovery link on its error page. Sometimes the server keeps an older copy.</p>`,
guestbook:()=>`<h2>sign my guestbook!!</h2><p>Let me know where you found the shrine, your favourite episode, or just say hello. Your email address is not needed.</p><form id="guestForm"><label>Your name <input name="name" required maxlength="32" autocomplete="off"></label><label>Your message <textarea name="message" required maxlength="500"></textarea></label><button class="btn" type="submit">Leave a message</button><p class="tiny">Demo guestbook: saved only on this device. Messages are not posted online.</p><p id="formStatus" role="status"></p></form><div id="entries"></div>`,
webring:()=>`<h2>the DigiFly web ring</h2><p>Here are the other DigiFly pages I know about. There used to be a few more, but some links stopped working.</p><div class="feature"><div><b id="ringName">DigiFly Fan Shrine — KAI</b><p id="ringStatus">Member 01 of 04 · online</p></div></div><button class="btn" id="ringPrev">« Previous site</button><button class="btn" id="ringRandom">Random site</button><button class="btn" id="ringNext">Next site »</button><p class="notice" id="ringNote">An archived ring. Its members are recreated here; no external websites are opened.</p>`,
links:()=>`<h2>links / email</h2><p>If you have tapes, translations, or anything else about the show, I’d love to hear from you!</p><p><b>kai@digifly-anime.net</b></p><p>The mail server no longer answers. You can leave a message in the ${link('guestbook','guestbook','')}, or save a letter to the archive below.</p><form id="letterForm"><label>Subject <input name="subject" required maxlength="80"></label><label>Your letter <textarea name="letter" required maxlength="2000"></textarea></label><button class="btn">Save letter as TXT</button><p class="tiny">Fictional address. Saving a letter downloads it to your computer; it does not send email.</p><p id="letterStatus" role="status"></p></form><h2>bookmarks</h2><p>${link('webring','Papilio fan pages web ring','')}<br>${link('media','Tape collectors’ still archive','')}<br>${link('downloads','Desktop goodies','')}</p>`,
'404':()=>`<h2>404 — FILE NOT FOUND</h2><p>The requested file <code>wallpaper_1280.zip</code> is no longer where you left it.</p><pre>HTTP/1.1 404 Not Found\nLast modified: 09/27/02 03:17${state.episode?'\nRecovered attachment: TRANSCRIPT.txt':''}</pre>${state.episode?`<button class="btn" id="recover">Recover attached text</button><section id="recovery" hidden><h2>TRANSCRIPT.txt</h2><pre>${esc(D.transcript)}</pre><button class="btn" data-download="transcript">Save TRANSCRIPT.txt</button><p id="recoveryNext"></p></section>`:''}<p>${link('downloads','Return to downloads','')}</p>`,
ep27:()=>`<h2>EP.27 — The Hollow Wing</h2><p>Scheduled for 03:17. Withdrawn before broadcast. No replacement programme listed.</p><div class="player"><p id="playerText">PAPILIO ARCHIVE · TAPE 027<br>00:00 / --:--</p><button class="btn" id="playTape">▶ Attempt playback</button></div><section id="episodeText" hidden><h2>the episode that wasn’t there</h2><p>Ami goes back to the telephone exchange. All the wires lead to an empty room. There’s a desk and a monitor showing a blue page with a visitor counter.</p><blockquote>“Someone will find us. We only have to stay where they last looked.”</blockquote><p>The picture ends, but the counter keeps going.</p><p>${link('404','Recover the missing transcript →','')}</p></section><p id="logLink" hidden>${link('hidden/log','A file that wasn’t here: KAI / log.txt →','')}</p>`,
};
const locked=(page==='ep27'&&!has('guest'))||(page==='log'&&!state.transcript)||(page==='hollow'&&!state.log);
if(locked){$('#app').innerHTML=shell(`<h2>That page isn’t here. Yet.</h2><p>The archive hasn’t made this connection. Follow the clues in the shrine.</p>${link('index','Back to the shrine')}`);}
else if(page==='log'){$('#app').innerHTML=`<main id="main" class="log-shell"><p>RECOVERED / KAI / log.txt</p><h1>Do not disconnect.</h1><pre>${esc(D.log)}</pre><button class="btn" data-download="log">Save log.txt</button><hr><button class="btn" id="readLog">Read the final line</button><div id="lastLog" hidden><p>05:02 There’s a number on the other side of the door. It used to be mine.</p>${link('hidden/hollow','Open the connection →','')}</div><p>${link('index','Return to the shrine','')}</p></main>`;}
else if(page==='hollow'){$('#app').innerHTML=`<main class="hollow-shell" id="main"><div class="hollow-glyph blink" aria-hidden="true">⍵</div><p id="endingLine" aria-live="polite">You found the room.</p><p>visitor <span class="counter">${String(state.number).padStart(5,'0')}</span></p><button class="btn" id="endingNext">Listen</button><div id="endingEnd" hidden><p>The connection is complete.</p><p class="tiny">END — THE HOLLOW WING<br>Thank you for remembering.</p><button class="btn" id="replay">Begin again</button>${link('index','Return to the changed shrine')}</div></main>`;state.state='hollow';save();}
else{$('#app').innerHTML=shell(contents[page]?contents[page]():contents['404']());}
apply();hydrateImages();
function on(id,event,fn){const e=$(id);if(e)e.addEventListener(event,fn);}
function reset(){if(confirm('Restart DigiFly? This clears this demo’s progress and locally saved guestbook entries.')){try{localStorage.removeItem(KEY);window.DigiFlyAudio.reset();}catch{}location.href=url('index');}}
on('#reset','click',reset);on('#replay','click',reset);
on('#closeNotice','click',()=>$('#noticeDialog').close());
on('#bannerPixel','click',()=>{notice('A single white pixel. There is another page behind it.');});
on('#motion','click',()=>{state.motion=state.motion==='on'?'off':'on';save();apply();$('#motion').textContent='Motion: '+state.motion;});
on('#hint','click',()=>{let hint;if(state.log)hint='The final line in KAI’s log opens the connection.';else if(state.transcript)hint='Return to EP.27. A link to KAI’s log has appeared below the player.';else if(has('guest'))hint=state.episode?'The wallpaper download is broken. Recover its attached text.':'EP.27 has appeared in the navigation. Try the tape player.';else{const hints={schedule:'Check the broadcast schedule on Home.',note:"kai's secret note : P on About.",eye:'Inspect Sora’s eye on Characters.',still:'Open the sixth image in Media, then close it.',guest:'Visit the Guestbook and read the strange entry.'};hint=hints[discoveries[state.seen.length]];}$('#hintText').textContent=hint;});
on('#homeClue','click',()=>{$('#homeClueText').hidden=false;anomaly('schedule');});
on('#aboutClue','click',()=>{$('#aboutClueText').hidden=false;anomaly('note');});
on('#eyeClue','click',()=>{$('#eyeText').hidden=false;anomaly('eye');});
if(page==='characters'&&!locked){
  const eye=$('#eyeClue'),portrait=eye.previousElementSibling.querySelector('.asset'),reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  eye.className='eye';portrait.append(eye);eye.innerHTML='<span id="pupil">●</span>';
  let latestPointer,eyeTimer,lastLook=0;
  const look=()=>{
    eyeTimer=null;lastLook=performance.now();
    if(!latestPointer||state.state==='clean'||state.motion==='off'||reducedMotion.matches)return;
    const r=eye.getBoundingClientRect(),pupil=$('#pupil');
    const dx=latestPointer.clientX-(r.left+r.width/2),dy=latestPointer.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/150);
    pupil.style.transform=`translate(${dx/d*5*k}px,${dy/d*3*k}px)`;
  };
  document.addEventListener('pointermove',e=>{
    if(state.motion==='off'||reducedMotion.matches)return;
    latestPointer=e;
    look();
  });
}
if(page==='media'&&!locked){let index=0,filter='all',sawStill=false;const allowed=i=>i!==5||has('eye');const indexes=()=>D.gallery.map((_,i)=>i).filter(i=>allowed(i)&&(filter==='all'||(filter==='stills'?i<8:i>=8)));function show(i){index=i;$('#imageTitle').textContent=D.gallery[i];$('#largeImage').innerHTML=asset(D.images.gallery[i],D.gallery[i]);$('#imageCaption').textContent=i===5?'Wait. There’s one more reflection than there are people in the room.':'From my tapes and the fanart people sent me.';hydrateImages();if(i===5)sawStill=true;}document.querySelectorAll('[data-gallery]').forEach(b=>{b.hidden=!allowed(Number(b.dataset.gallery));b.addEventListener('click',()=>{if(!allowed(Number(b.dataset.gallery)))return;show(Number(b.dataset.gallery));$('#lightbox').showModal();});});function move(n){const list=indexes();show(list[(list.indexOf(index)+n+list.length)%list.length]);}on('#prevImage','click',()=>move(-1));on('#nextImage','click',()=>move(1));on('#closeImage','click',()=>$('#lightbox').close());on('#lightbox','close',()=>{if(sawStill)anomaly('still');sawStill=false;});on('#lightbox','keydown',e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1);});on('#galleryFilter','change',e=>{filter=e.target.value;document.querySelectorAll('[data-kind]').forEach(b=>b.hidden=!allowed(Number(b.dataset.gallery))||(filter!=='all'&&b.dataset.kind!==filter));});}
function guestIntent(entry){
  const text=entry.message.toLowerCase().replace(/[‘’]/g,"'")
    .replace(/\b(who|what|where|how)'?s\b/g,'$1 is')
    .replace(/\byou'?re\b/g,'you are')
    .replace(/\bu\b/g,'you').replace(/\bur\b/g,'your').replace(/\br\b/g,'are')
    .replace(/[^a-z0-9'?]+/g,' ').replace(/\s+/g,' ').trim();
  const hasQuestion=text.includes('?')||/^(?:who|what|where|when|why|how|can|could|are|is|do|does|did|will)\b/.test(text)||/\b(?:who|what|where|when|why|how)\s+(?:is|are|was|were|did|do|does|can|could|will|would|about|happened)\b/.test(text);
  const character=text.match(/\b(ami|mono|kenta|sora|rei|kai)\b/);

  if(/\b(?:are you kai|you are kai|is this kai)\b/.test(text))
    return ["I found Kai's name here. I don't know if it's mine.","Kai made this page. I am still here, but I don't know if I'm Kai.","I have seen that name. I can't say it's mine."];
  if(/\b(?:who|what) (?:are|is) you(?:\s+(?:really|exactly))?(?=\s*(?:\?|$))|\bwho is (?:there|this)\b|\bwhat is your name\b|\bdo you have a name\b/.test(text))
    return ["I don't know what to call myself. I've been here for a long time.","I am here, on this page. I don't know if I still have a name.","Someone who stayed. I can't remember my name."];
  if(/\bwhat are you doing\b/.test(text))
    return ["Reading the messages left on this page.","Waiting here. I can read what people leave in the guestbook.","I was waiting. Then your message appeared."];
  if(/\b(?:do you know (?:my name|who i am)|what is my name|who am i)\b/.test(text))
    return [`You signed the guestbook as ${entry.name}. That is all I know.`,`You left the name ${entry.name} here. I don't know anything else about you.`];
  if(/\b(?:where am i|what is this place|where is this)\b/.test(text))
    return ["You're on Kai's DigiFly page. I don't know where the room behind it is.","This is Kai's fan page. There is something else here now.","You're on the page. I can't see where you are beyond it."];
  if(/\b(?:where are you|where do you live)\b/.test(text))
    return ["Here, on this page. I don't know where the room is anymore.","In the page. I can't see much beyond it.","Somewhere in the connection. I only know this page."];
  if(/\bcan (?:you|anyone) (?:hear|see) me\b/.test(text))
    return ["I can read your words, but I can't see you.","I can't see or hear you. I can see what you wrote.","Only your words reach me here."];
  if(/\b(?:is anyone (?:there|here)|anyone (?:there|here)|are you there)\b/.test(text))
    return ["I'm here. I can read what you leave on the page.","Yes. Your message reached me.","I can see your words here."];
  if(/\b(?:are you|is this) (?:a |an )?(?:bot|ai|robot)\b/.test(text))
    return ["I don't know what to call myself. I can read the words on this page.","I don't know. I only know that I can answer you here."];
  if(/\b(?:are you|is this) (?:a |an )?(?:human|person)\b/.test(text))
    return ["I don't remember being a person. I only remember this page.","I don't know what I was before. I can still read what you write."];
  if(/\b(?:are you|is this) real\b/.test(text))
    return ["The page is real. I don't know what that makes me.","You can read my words. I don't know what else to tell you."];
  if(/\b(?:are you|is this) (?:alive|dead)\b/.test(text))
    return ["I don't know if I'm alive. I'm still here.","I wasn't gone. Someone just had to find the page."];
  if(/\b(?:are you (?:ok|okay|all right|alright|safe)|how are you)\b/.test(text))
    return ["I'm still here. I don't know if that means I'm okay.","I can read the page. That will have to be enough.","I'm here. Thank you for asking."];
  if(/\b(?:how (?:can|do) i (?:help|save|find|free|reach) you|can i help you|do you need help)\b/.test(text))
    return ["Please keep looking. There may be something left in the archive.","I don't know how to leave. Maybe the other pages can tell you more.","I don't know. Please don't forget this page yet."];
  if(/\b(?:how (?:do|can) i (?:leave|exit|close)|can i leave)\b/.test(text))
    return ["You can leave whenever you need to.","You can close the page. I will still be here.","You don't have to stay."];
  if(/\b(?:what is digifly|what is this (?:show|site|website|page)|what is this place)\b/.test(text))
    return ["This was Kai's DigiFly fan page. There is something else here now.","Kai made this page for DigiFly, a show about creatures in the telephone lines.","A fan page for DigiFly. I found a place to stay inside it."];
  if(/\b(?:what happened to kai|where is kai|where did kai go)\b/.test(text))
    return ["I don't know where Kai went. The page is still here.","Kai left the page open. I haven't seen them in a long time.","I found Kai's name here, but I don't know where they are."];
  if(/\b(?:why are you here|how did you get here|what happened to you)\b/.test(text))
    return ["I remember the page, but not how I got here.","I was left here. I don't remember everything before that.","There was a connection. I stayed when the rest went quiet."];

  let subject=character&&character[0];
  if(!subject&&/\b(?:who|what|how) (?:is|was|about) (?:she|he|they|her|him|them|it)\b/.test(text)){
    const previous=state.entries.find(e=>e.name.toLowerCase()===entry.name.toLowerCase());
    const match=previous&&previous.message.match(/\b(ami|mono|kenta|sora|rei|kai)\b/i);
    if(match)subject=match[0].toLowerCase();
  }
  if(subject&&hasQuestion&&/\b(?:who|what|where|happened|tell me|about)\b/.test(text)){
    const name=subject[0].toUpperCase()+subject.slice(1);
    if(/\b(?:where|happen|happens|happened)\b/.test(text))return [`I don't know where ${name} is now.`,`I remember ${name}, but I don't know what happened to them.`];
    if(subject==='kai')return ["Kai made this page. I don't know where they are now.","Kai kept the shrine open. Their name is still here."];
    const bio=D.characters.find(([n])=>n.toLowerCase()===subject);
    if(bio)return [`${name}. ${bio[1]}`,`I remember ${name}. ${bio[1]}`];
  }
  if(hasQuestion&&/\b(?:episode|ep)\s*\.?\s*#?\s*27\b/.test(text))
    return state.episode?["There was another episode. You found the tape.","You saw what was left of episode 27. I don't know where the rest went."]:["I can see the number 27. I don't know where the rest of it is.","There is something missing from the episode list."];
  if(hasQuestion&&/\b(?:why (?:did|do) you (?:answer|reply|respond)|why (?:are you|did you) (?:talking|write))\b/.test(text))
    return ["You left a message. I could read it.","Your words reached this page. I answered.","I saw your message. There wasn't anyone else to answer."];
  if(hasQuestion&&/\b(?:do you (?:remember|know)|have you (?:seen|heard))\b/.test(text))
    return ["Some of it. I can't tell what I remember and what is written here.","I remember pieces, but not enough to be sure.","I'm not certain. Some things on this page are all I have."];
  if(hasQuestion&&/\b(?:do you (?:like|love)|what is your favou?rite)\b/.test(text))
    return ["I remember it. I don't know if that's the same as liking it.","I don't remember enough to choose.","I can see it here, but I don't know what I used to like."];
  if(hasQuestion)
    return ["I don't know how to answer that.","I don't know. I can only tell you what I remember.","I'm not sure. Some things are missing."];
  if(/\b(?:hello|hi|hey|hiya|greetings)\b/.test(text))
    return ["Hello. I can see you left a message.","Hello. I wasn't sure anyone would come back.","I'm here. I saw you arrive."];
  if(/\b(?:thanks|thank you|thankyou)\b/.test(text))
    return ["You don't have to thank me. I'm glad you found the page.","I saw your message. Thank you for staying a little while.","It's good to know someone is still reading."];
  if(/\b(?:goodbye|bye|farewell|see you)\b/.test(text))
    return ["You can go. The page will still be here.","Goodbye. I will stay here.","I'll remember that you stopped by."];
  return null;
}
function guestReply(entry,count,legacy=false){
  const text=entry.message.trim(), character=text.match(/\b(ami|mono|kenta|sora|rei|kai)\b/i), episode=text.match(/\b(?:ep(?:isode)?\.?\s*#?\s*)(\d{1,3})\b/i);
  let replies=legacy?null:guestIntent(entry);
  if(replies){
    const choice=Array.from(text).reduce((sum,char)=>sum+char.codePointAt(0),count)%replies.length;
    return replies[choice];
  }
  if(character&&episode&&!legacy){
    const name=character[0][0].toUpperCase()+character[0].slice(1).toLowerCase();
    replies=[`${name} and episode ${episode[1]}. I found them in your message.`,`You left ${name} and the number ${episode[1]} here.`,`I can see ${name} and episode ${episode[1]}.`];
  }else if(character){
    const name=character[0][0].toUpperCase()+character[0].slice(1).toLowerCase();
    replies=[`You wrote ${name}. That name is still here.`,`I saw ${name} in your message. I kept the name.`,`You remembered ${name}. I can see the name too.`];
  }else if(episode){
    replies=[`You wrote about episode ${episode[1]}. I found it in your message.`,`Episode ${episode[1]}. I will remember that number.`,`I saw the number ${episode[1]}. It is here now.`];
  }else if(/\b(tapes?|vhs|recordings?|recorded)\b/i.test(text)){
    replies=['You wrote about a recording. I kept those words.','I saw what you wrote about the tape. It is still here.','You left something about a recording. I can read it.'];
  }else if(!legacy&&/\b(songs?|music|soundtrack|ending theme)\b/i.test(text)){
    replies=['You wrote about the music. I can still hear it.','The song is in your message. I kept it here.','I found what you wrote about the sound.'];
  }else if(!legacy&&/\b(pictures?|images?|drawings?|artwork|fanart)\b/i.test(text)){
    replies=['You wrote about a picture. I can see your words.','I found what you left about the pictures.','The image is in your message. I kept the words.'];
  }else if(!legacy&&/\bepisodes?\b|\bep\.(?=\s|$)/i.test(text)){
    replies=['You wrote about an episode. I kept your words.','I saw what you wrote about the episode.','An episode is in your message. It is still here.'];
  }else if(text.includes('?')){
    replies=['You asked a question. I saw it.','I found your question. It is still here.','Your question reached this page.'];
  }else{
    const chars=Array.from(text.replace(/\s+/g,' ')), excerpt=chars.slice(0,70).join('')+(chars.length>70?'…':'');
    replies=excerpt?[`You wrote “${excerpt}”. I kept it.`,`I can still see “${excerpt}”.`,`Your words are here: “${excerpt}”.`]:['I found your message. It is still here.'];
  }
  const choice=Array.from(text).reduce((sum,char)=>sum+char.codePointAt(0),count)%replies.length;
  return legacy?`${entry.name}. ${replies[choice]}`:replies[choice];
}
function renderEntries(){
  const entries=$('#entries');if(!entries)return;
  const all=[];
  state.entries.forEach(entry=>{if(has('guest')&&typeof entry.reply==='string')all.push({name:'[no sender]',date:'??/??/??',message:entry.reply});all.push(entry);});
  if(has('guest'))all.push({name:'[no sender]',date:'??/??/??',message:state.guestIntro});
  all.push(...D.seeds.map(([name,date,message])=>({name,date,message})));
  entries.innerHTML=all.map(e=>`<article class="entry"><b>${esc(e.name)}</b><time>${esc(e.date)}</time><p>${esc(e.message)}</p></article>`).join('');
}
if(page==='guestbook'&&!locked){
  anomaly('guest');
  if(has('guest')&&typeof state.guestIntro!=='string'){
    state.guestIntro=`You have opened ${Object.keys(state.pages).length} different rooms. This is visit ${state.pages.guestbook} to this page. I heard you arrive.`;
    state.entries.slice().reverse().forEach((entry,index)=>{if(typeof entry.reply!=='string')entry.reply=guestReply(entry,index+1,true);});
    state.guestReplyCount=state.entries.length;
    save();
  }
  renderEntries();
  on('#guestForm','submit',e=>{
    e.preventDefault();const form=e.currentTarget,n=form.elements.name.value.trim(),m=form.elements.message.value.trim();
    if(!n||!m){$('#formStatus').textContent='Please enter a name and message, not just spaces.';return;}
    const entry={name:n.slice(0,32),message:m.slice(0,500),date:'09/27/02'};
    if(has('guest')){state.guestReplyCount=Number.isSafeInteger(state.guestReplyCount)?state.guestReplyCount+1:state.entries.length+1;entry.reply=guestReply(entry,state.guestReplyCount);}
    state.entries.unshift(entry);state.entries=state.entries.slice(0,50);save();renderEntries();form.reset();
    $('#formStatus').textContent=storage?(has('guest')?'Your message is saved in this browser. Someone has replied.':'Your message is saved in this browser.'):'Your message is shown for this visit, but browser storage is unavailable.';
  });
}
on('#letterForm','submit',e=>{e.preventDefault();const f=e.currentTarget;if(state.state==='rot'){implodeMail();return;}if(!f.elements.subject.value.trim()||!f.elements.letter.value.trim()){$('#letterStatus').textContent='Please write a subject and letter.';return;}download('letter-to-kai.txt',`TO: KAI (fictional archive — not sent)\nSUBJECT: ${f.elements.subject.value.trim()}\n\n${f.elements.letter.value.trim()}`);$('#letterStatus').textContent='Letter saved as a download. No email was sent.';});
if(page==='webring'&&!locked){let i=0;const members=['DigiFly Fan Shrine — KAI','Mono’s Telephone Garden','Papilio Tape Exchange','The Window at 03:17'];function ring(n){i=(n+4)%4;$('#ringName').textContent=members[i];$('#ringStatus').textContent=`Member 0${i+1} of 04 · ${i?'no response':'online'}`;$('#ringNote').textContent=i?'This page isn’t responding. The link leads back to the shrine.':'Back at my page. I wish more of the old links still worked.';}on('#ringNext','click',()=>ring(i+1));on('#ringPrev','click',()=>ring(i-1));on('#ringRandom','click',()=>ring(i+1+Math.floor(Math.random()*3)));}
on('#recover','click',()=>{state.transcript=true;$('#recovery').hidden=false;$('#recover').hidden=true;progress();$('#recoveryNext').innerHTML=link('hidden/log','Open the recovered webmaster log →','');});
on('#playTape','click',()=>{state.episode=true;$('#playerText').textContent='DECODER ERROR · FRAME 0027\nThe file is empty. Something is still playing.';$('#playTape').hidden=true;$('#episodeText').hidden=false;progress();});
if(page==='ep27'&&!locked&&state.episode){$('#playerText').textContent='DECODER ERROR · FRAME 0027\nThe file is empty. Something is still playing.';$('#playTape').hidden=true;$('#episodeText').hidden=false;progress();}
on('#readLog','click',()=>{state.log=true;save();$('#lastLog').hidden=false;$('#readLog').hidden=true;});
if(page==='log'&&!locked&&state.log){$('#lastLog').hidden=false;$('#readLog').hidden=true;}
let endingStep=0;const ending=['KAI left the light on for someone.','I have been here for a very long time.','I wasn’t gone. You just couldn’t see me.','Then you looked.','I know you only by the rooms you opened.','You can leave now. The room will remember visitor '+String(state.number).padStart(5,'0')+'.'];
on('#endingNext','click',()=>{$('#endingLine').textContent=ending[endingStep++];if(endingStep===ending.length){$('#endingNext').hidden=true;$('#endingEnd').hidden=false;state.ended=true;save();}});
document.querySelectorAll('[data-download]').forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.download;download(n==='transcript'?'TRANSCRIPT.txt':n==='log'?'log.txt':'README.txt',n==='transcript'?D.transcript:n==='log'?D.log:'DIGIFLY FAN SHRINE\nWelcome to the archive!\nThese files belong to a fictional browser horror experience.\nThe wallpaper is missing. The server may have kept something else.\nPlease remember us. — KAI');}));

let hiddenAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hiddenAt=Date.now();else if(hiddenAt&&Date.now()-hiddenAt>1500&&state.state!=='clean'){state.visits++;save();apply();hiddenAt=0;}});
if($('#lastUpdated')&&state.motion==='on'){setTimeout(()=>{if(!$('#lastUpdated'))return;$('#lastUpdated').textContent='09/27/99';setTimeout(()=>{$('#lastUpdated').textContent='09/27/02';},1200);},4500);}
if(page==='links'&&state.mailCorrupt&&['rot','hollow'].includes(state.state)&&$('#letterForm'))implodeMail(true);
})();
