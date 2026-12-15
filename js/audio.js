/* DigiFly soundtrack: state-based playback and cross-page position restore. */
(() => {
  'use strict';
  const POSITION = 'digifly_audio_position_v1';
  const root = new URL('../', document.currentScript.src);
  const audio = new Audio(new URL('assets/audio/missing-ova-loop.wav', root).href);
  audio.loop = true;
  audio.preload = 'metadata';
  let state = 'clean', blocked = false;
  let failed = false, pending = false, leaving = false;
  let savedTime = 0, lastCheckpoint = -1;
  try {
    savedTime = Math.max(0, Number(sessionStorage.getItem(POSITION)) || 0);
  } catch { /* Playback remains usable without browser storage. */ }
  audio.volume = 0.35;
  const active = () => ['flicker', 'rot'].includes(state) && !document.hidden && !leaving;
  function checkpoint() { if (Number.isFinite(audio.currentTime)) { savedTime=audio.currentTime; try { sessionStorage.setItem(POSITION,String(savedTime)); } catch {} } }
  function update() {
    let status=document.getElementById('soundStatus');
    const message=['flicker','rot'].includes(state) ? failed ? 'The soundtrack could not be loaded.' : blocked ? 'Click anywhere or press Enter to start the soundtrack.' : '' : '';
    if (!message) { if(status) status.remove(); return; }
    if (!status) {
      const main=document.getElementById('main');
      if (!main) return;
      status=document.createElement('p'); status.id='soundStatus'; status.className='notice'; status.setAttribute('role','status');
      main.append(status);
    }
    status.textContent=message;
  }
  function sync(next) {
    state=next;
    if (!active()) { audio.pause(); checkpoint(); }
    else if (audio.paused && !pending && !failed && !blocked) play();
    update();
  }
  function play() {
    if (!active() || pending) return;
    pending=true;
    Promise.resolve(audio.play()).then(() => {
      pending=false; blocked=false;
      if (!active()) audio.pause();
      update();
    }).catch(error => {
      pending=false;
      if (error.name === 'NotAllowedError') blocked=true;
      else if (error.name !== 'AbortError') { failed=true; console.error('Soundtrack playback failed:', error); }
      update();
    });
  }
  audio.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      try { audio.currentTime = savedTime % audio.duration; } catch {}
    }
  });
  audio.addEventListener('timeupdate', () => {const second=Math.floor(audio.currentTime); if(second!==lastCheckpoint){lastCheckpoint=second;checkpoint();}});
  audio.addEventListener('error', () => {failed=true;console.error('Soundtrack could not be loaded:', audio.error);update();});
  window.DigiFlyAudio = {
    sync,
    reset() { audio.pause(); savedTime=0; try { audio.currentTime=0;sessionStorage.removeItem(POSITION); } catch {} }
  };
  document.addEventListener('DOMContentLoaded', () => {
    sync(state);
  });
  // Browsers may require a new gesture after a full-page navigation.
  function retry() {
    if(blocked && active()){blocked=false;play();}
  }
  document.addEventListener('click', retry);
  document.addEventListener('keydown', e=>{if(e.key==='Enter'||e.key===' ')retry(e);});
  document.addEventListener('visibilitychange',()=>sync(state));
  window.addEventListener('pagehide',()=>{leaving=true;checkpoint();audio.pause();});
  window.addEventListener('pageshow',()=>{leaving=false;sync(state);});
})();
