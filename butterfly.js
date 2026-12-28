(() => {
  'use strict';
  const enabled = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
  const cursor = document.createElement('div');
  cursor.className = 'butterfly-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.hidden = true;
  for (const c of ['butterfly-wing left','butterfly-wing right','butterfly-body','butterfly-spark one','butterfly-spark two']) {
    const el = document.createElement('span'); el.className = c; cursor.append(el);
  }
  // Convert blue pencil strokes to ivory while making the pale wing fill transparent.
  // Alpha is derived from both the original transparency and the pixel luminance,
  // preserving the exact animated contour without covering the landscape.
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('width','0');svg.setAttribute('height','0');
  svg.style.cssText='position:absolute;pointer-events:none;width:0;height:0;overflow:hidden';
  const defs=document.createElementNS(ns,'defs'),outline=document.createElementNS(ns,'filter');
  outline.setAttribute('id','butterfly-ink-outline');
  outline.setAttribute('color-interpolation-filters','sRGB');
  const matrix=document.createElementNS(ns,'feColorMatrix');
  matrix.setAttribute('type','matrix');
  matrix.setAttribute('values','0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .87  -.66 -2.22 -.22 2.7 0');
  outline.append(matrix);defs.append(outline);svg.append(defs);document.body.append(svg);
  const sprite = document.createElement('img');
  sprite.className = 'butterfly-sprite'; sprite.alt = ''; sprite.draggable = false;
  sprite.addEventListener('load', () => cursor.classList.add('has-sprite'));
  sprite.src = 'assets/butterfly-flutter.gif';
  cursor.append(sprite);
  const trail = document.createElement('div');
  trail.className = 'butterfly-trail'; trail.setAttribute('aria-hidden','true');
  document.body.append(trail,cursor);
  let target = null, x = 0, y = 0, mouse = false, pressed = false, clickTimer;
  let rotation=0, touchPair=null, trackpadBase=null;
  const motionAllowed=matchMedia('(prefers-reduced-motion: no-preference)');
  let lastTrailX = -1000, lastTrailY = -1000, lastTrailAt = 0, serial = 0;
  const controls = 'a[href],button:not(:disabled),[role="button"],summary,input[type="button"],input[type="submit"]';
  function getTarget(node) {
    if (!(node instanceof Element) || node.closest('video,audio,textarea,select,input:not([type="button"]):not([type="submit"]),.pet-sprite,[contenteditable="true"],[aria-disabled="true"],[disabled]')) return null;
    const control = node.closest(controls);
    return control || (node.closest('.reader-stage') ? null : node);
  }
  function hide() {
    if (target) target.classList.remove('butterfly-target');
    target = null; cursor.hidden = true; lastTrailX = -1000; lastTrailY = -1000;
  }
  function update(node) {
    if (!enabled.matches || !mouse || pressed) return hide();
    const next = getTarget(node);
    if (!next) return hide();
    if (target !== next) {
      if (target) target.classList.remove('butterfly-target');
      target = next; target.classList.add('butterfly-target');
    }
    const host = target.closest('dialog[open]') || document.body;
    if (cursor.parentElement !== host) {
      trail.replaceChildren(); host.append(trail,cursor);
    }
    cursor.style.transform = 'translate3d('+(x-13)+'px,'+(y-13)+'px,0) rotate('+rotation+'deg)';
    cursor.hidden = false;
  }
  function particle(px,py,kind,burst=false) {
    while(trail.childElementCount>=28) trail.firstElementChild.remove();
    const p=document.createElement('span');
    p.className='butterfly-particle '+kind;
    const size=kind==='bubble'? 5+Math.random()*8 : 5+Math.random()*7;
    const drift=(Math.random()-.5)*(burst?72:35);
    p.style.cssText='left:'+px+'px;top:'+py+'px;--size:'+size+'px;--dx:'+drift+'px;--dy:'+(-12-Math.random()*(burst?38:21))+'px;--tilt:'+((Math.random()-.5)*90)+'deg;--life:'+(650+Math.random()*250)+'ms';
    trail.append(p); p.addEventListener('animationend',()=>p.remove(),{once:true});
    setTimeout(()=>p.remove(),1100);
  }
  function leaveTrail() {
    if (cursor.hidden) return;
    const now=performance.now(), distance=Math.hypot(x-lastTrailX,y-lastTrailY);
    if(lastTrailX===-1000){lastTrailX=x;lastTrailY=y;lastTrailAt=now;return;}
    if(distance<15 || now-lastTrailAt<28) return;
    particle(lastTrailX+(Math.random()-.5)*12,lastTrailY+(Math.random()-.5)*12,serial++%3===0?'star':'bubble');
    if(serial%4===0) particle(x+8,y-4,'star');
    lastTrailX=x;lastTrailY=y;lastTrailAt=now;
  }
  document.addEventListener('pointermove', e => {
    if(touchPair && e.pointerType==='touch')return;
    mouse = e.pointerType === 'mouse';
    x = e.clientX; y = e.clientY; update(e.target); leaveTrail();
  }, {passive:true});
  document.addEventListener('pointerover', e => {
    if(touchPair && e.pointerType==='touch')return;
    mouse = e.pointerType === 'mouse';
    x = e.clientX; y = e.clientY; update(e.target);
  }, {passive:true});
  document.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') { mouse = false; hide(); trail.replaceChildren(); return; }
    pressed = !e.target.closest(controls) || !!e.target.closest('.book-cover');
    if (pressed) hide();
  }, {passive:true});
  document.addEventListener('pointerup', e => {
    pressed = false; if (e.pointerType !== 'mouse') return;
    mouse = true; x = e.clientX; y = e.clientY; update(document.elementFromPoint(x,y));
  }, {passive:true});
  // Two-finger rotation on touchscreens. Single taps and native pinch zoom stay intact.
  const pairGeometry=(a,b)=>({x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,
    angle:Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX)*180/Math.PI,
    distance:Math.hypot(b.clientX-a.clientX,b.clientY-a.clientY)});
  const angularDifference=(a,b)=>((a-b+540)%360)-180;
  function showTouchButterfly(geometry,host){
    if(target){target.classList.remove('butterfly-target');target=null;}
    if(cursor.parentElement!==host){trail.replaceChildren();host.append(trail,cursor);}
    cursor.classList.add('two-finger');
    cursor.style.transform='translate3d('+(geometry.x-24)+'px,'+(geometry.y-24)+'px,0) rotate('+rotation+'deg)';
    cursor.hidden=false;
  }
  function finishTouchRotation(){
    if(!touchPair)return;touchPair=null;cursor.classList.remove('two-finger');hide();
  }
  document.addEventListener('touchstart',e=>{
    if(!motionAllowed.matches||e.touches.length!==2||!getTarget(e.target))return;
    const a=e.touches[0],b=e.touches[1],g=pairGeometry(a,b);
    if(g.distance<10)return;
    mouse=false;trail.replaceChildren();
    touchPair={ids:[a.identifier,b.identifier],angle:g.angle,distance:g.distance,rotation,
      host:e.target.closest('dialog[open]')||document.body,rotating:false};
    showTouchButterfly(g,touchPair.host);
  },{passive:true});
  document.addEventListener('touchmove',e=>{
    if(!touchPair||e.touches.length!==2)return;
    const a=Array.from(e.touches).find(t=>t.identifier===touchPair.ids[0]);
    const b=Array.from(e.touches).find(t=>t.identifier===touchPair.ids[1]);
    if(!a||!b)return finishTouchRotation();
    const g=pairGeometry(a,b),change=angularDifference(g.angle,touchPair.angle),scale=g.distance/touchPair.distance;
    // Only claim a deliberate twist; an in/out pinch remains a browser zoom.
    if(!touchPair.rotating&&Math.abs(change)>8&&Math.abs(scale-1)<.15)touchPair.rotating=true;
    if(touchPair.rotating&&Math.abs(scale-1)<.22&&e.cancelable)e.preventDefault();
    rotation=touchPair.rotation+change;
    showTouchButterfly(g,touchPair.host);
  },{passive:false});
  document.addEventListener('touchend',e=>{if(e.touches.length<2)finishTouchRotation();},{passive:true});
  document.addEventListener('touchcancel',finishTouchRotation,{passive:true});
  // Safari can also expose two-finger trackpad rotation through gesture events.
  document.addEventListener('gesturestart',()=>{if(mouse&&!cursor.hidden&&!touchPair)trackpadBase=rotation;},{passive:true});
  document.addEventListener('gesturechange',e=>{
    if(trackpadBase===null||touchPair||!Number.isFinite(e.rotation))return;
    rotation=trackpadBase+e.rotation;update(document.elementFromPoint(x,y));
  },{passive:true});
  document.addEventListener('gestureend',()=>{trackpadBase=null;},{passive:true});
  document.addEventListener('click', e => {
    if (!mouse || cursor.hidden || !getTarget(e.target)) return;
    cursor.classList.remove('flutter-click'); void cursor.offsetWidth;
    cursor.classList.add('flutter-click'); clearTimeout(clickTimer);
    clickTimer = setTimeout(() => cursor.classList.remove('flutter-click'), 380);
    for(let i=0;i<5;i++) particle(x+(Math.random()-.5)*18,y+(Math.random()-.5)*18,i%2?'bubble':'star',true);
  }, {passive:true});
  document.addEventListener('scroll', () => { if(mouse) update(document.elementFromPoint(x,y)); }, {capture:true,passive:true});
  document.addEventListener('pointerout', e => { if (!e.relatedTarget) { mouse = false; hide(); } }, {passive:true});
  document.addEventListener('pointercancel', () => { pressed = false; if(!touchPair)hide(); trail.replaceChildren(); }, {passive:true});
  window.addEventListener('blur', () => { pressed = false; mouse = false; finishTouchRotation();hide(); trail.replaceChildren(); });
  document.addEventListener('close', () => { hide(); trail.replaceChildren(); document.body.append(trail,cursor); }, true);
  enabled.addEventListener?.('change', () => { hide(); trail.replaceChildren(); });
})();
