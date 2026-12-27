(function(){
'use strict';
if(document.getElementById('fireqx-root'))return;
const base=new URL('.',document.currentScript.src).href.replace(/\/$/,'');
const host=document.createElement('div');
host.id='fireqx-root';
host.style.cssText='position:fixed!important;inset:0!important;z-index:2147483646!important;pointer-events:none!important;';
(document.body||document.documentElement).appendChild(host);
const shadow=host.attachShadow({mode:'closed'});
shadow.innerHTML=`<style>
*{box-sizing:border-box}
.fqx{font:14px/1.4 system-ui,-apple-system,Segoe UI,sans-serif;color:white;--red:#288cff;--gold:#3e8eff;--back:#0a0e18}
.hidden{display:none!important}
.float{position:fixed;z-index:3;top:50%;left:50%;width:60px;height:84px;transform:translate(-50%,-50%);pointer-events:auto;touch-action:none;-webkit-user-select:none;user-select:none;animation:floatAppear .45s cubic-bezier(.21,.9,.2,1.2) both}
.float .circle{position:relative;width:56px;height:56px;border:0;border-radius:50%;padding:0;display:block;cursor:grab;touch-action:none;outline:0;background:#07070b;isolation:isolate;filter:drop-shadow(0 0 3px #298cff88);-webkit-tap-highlight-color:transparent}
.float .circle:active{cursor:grabbing}
.circle img{display:block;width:100%;height:100%;object-fit:cover;border-radius:50%;position:relative;z-index:3;pointer-events:none}
.circle:before,.circle:after{inset:-4px;border:1px solid transparent;background:conic-gradient(from 25deg,transparent 0deg,transparent 220deg,#9bc6ff 260deg,#3492ff 290deg,transparent 317deg) border-box; -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px));mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px));opacity:.78;animation:spin 6s linear infinite}
.circle:before{border:1.7px solid #3693ff;box-shadow:0 0 5px #3894ff,0 0 10px #2489ff9c,inset 0 0 4px #5da6ffa0;animation:ringBreath 2.2s ease-in-out infinite}
.circle:after{inset:-5px;border:2px dashed #2985ff99;opacity:.64;animation:spin 16s linear infinite,shimmer 2.5s ease-in-out infinite}
.wordmark{position:absolute;z-index:5;top:64px;left:28px;transform:translateX(-50%);width:max-content;min-width:48px;text-align:center;margin:0;padding:3px 7px 2px;white-space:nowrap;border-radius:99px;border:1px solid #478ee1;background:linear-gradient(180deg,#17283b 0%,#0b0a10 72%);color:#fff;font:900 9px/1.05 system-ui;letter-spacing:.75px;text-shadow:0 1px 2px #000,0 0 5px #267ee2;box-shadow:inset 0 1px 0 #87bdff55,0 2px 4px #000b,0 0 7px #3794ff51}
.float:after{content:'';pointer-events:none;position:absolute;top:-4px;left:22px;width:13px;height:4px;background:radial-gradient(ellipse,#4c99ff88,transparent 74%);filter:blur(2px);animation:flicker 2.4s ease-in-out infinite alternate}
.modal{position:fixed;z-index:5;left:50%;top:50%;transform:translate(-50%,-50%);width:min(350px,calc(100vw - 28px));max-height:min(76vh,620px);overflow-y:auto;background:linear-gradient(145deg,rgba(25,28,41,.97),rgba(8,11,20,.98));border:1px solid #345d8c;border-radius:21px;box-shadow:0 0 0 1px rgba(91,167,255,.12),0 15px 34px #000b,0 0 15px #2278db21;padding:22px;pointer-events:auto;animation:dialogIn .26s cubic-bezier(.2,.86,.25,1) both;user-select:text;touch-action:pan-y;-webkit-backdrop-filter:blur(15px);backdrop-filter:blur(15px)}
.modal h2{margin:4px 0 12px;font:900 19px system-ui;letter-spacing:.25px}
.modal .headlogo{height:95px;width:95px;display:block;margin:-3px auto 17px;object-fit:cover;border-radius:50%;box-shadow:0 0 23px #2582eca8}
.modal label{display:block;margin:15px 0 7px;font-size:12px;font-weight:800;color:#e8e5ec}
.modal input{background:linear-gradient(180deg,#101522,#0a0e18);border:1px solid #414e5b;border-radius:11px;padding:13px;width:100%;color:#fff;font:600 15px system-ui;outline:0}
.modal input:focus{outline:1px solid #2981e5}
.modal button.primary{display:block;margin:15px 0 0;width:100%;border:1px solid #72b3ff66;border-radius:11px;background:linear-gradient(115deg,#398def,#1760b3);box-shadow:inset 0 1px 0 #9cc9ff70,0 5px 13px #1b7cee40;padding:12px;color:#fff;font:900 13px system-ui;letter-spacing:.5px;cursor:pointer}
.modal .close{background:none;border:0;color:#eee;position:absolute;right:11px;top:5px;font:24px system-ui;cursor:pointer;padding:7px}
.modal a.join{display:block;padding:12px;text-align:center;background:#10273e;color:#d9f4ff;border:1px solid #18a3e1;text-decoration:none;border-radius:11px;font-weight:800;margin-top:14px}
.modal .notice{font:11px/1.5 system-ui;color:#b3bace;margin:12px 0 0;text-align:center}
.modal .err{min-height:15px;margin:10px 0;color:#bfdcff;font:12px/1.5 system-ui}
.scanLayer{position:fixed;inset:0;z-index:9;pointer-events:none;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 50%,rgba(2,26,53,.10),transparent 76%);animation:fadeIn .16s ease-out both}
.scanLayer:before{content:"";position:absolute;left:0;right:0;top:-28vh;height:28vh;background:linear-gradient(180deg,transparent 0%,rgba(33,135,255,.025) 28%,rgba(45,141,255,.08) 55%,rgba(46,142,255,.18) 77%,rgba(60,149,255,.42) 94%,rgba(102,171,255,.8) 99%,#e3eeff 100%);border-bottom:2px solid #459aff;box-shadow:0 7px 17px rgba(40,138,255,.85),0 19px 47px rgba(29,132,255,.40),0 35px 80px rgba(0,108,235,.16);z-index:1;will-change:top,opacity;animation:verticalSweep var(--scan-seconds,3s) cubic-bezier(.25,.02,.55,1) 1 both}.scanner{width:min(54vw,168px);aspect-ratio:1;position:relative;border-radius:50%;background:repeating-radial-gradient(circle,#257fe916 0 2px,transparent 2px 34px),radial-gradient(circle,#051e39b8,#0c0714aa 72%);border:2px solid #43ff94;box-shadow:0 0 12px #28ff82,0 0 39px #0dff7770,inset 0 0 45px #2cfb7850;overflow:hidden}
.scanner:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from -90deg,#2aff7eb5,transparent 78deg,transparent 270deg,#26f379ad);animation:spin .68s linear infinite}
.scanner:after{content:"";position:absolute;inset:11px;border-radius:50%;border:1px dashed #4aff9e91;animation:spin 8s linear infinite reverse}
.reticle{position:absolute;inset:33%;border:1px solid #4bff92;border-radius:12px;z-index:2;box-shadow:0 0 22px #37ff8c;animation:reticle .7s ease-in-out infinite alternate}
.reticle:before,.reticle:after{content:"";position:absolute;left:50%;top:-28px;bottom:-28px;width:1px;background:#61ffab99;transform:translateX(-50%)}
.reticle:after{transform:translateX(-50%) rotate(90deg)}
.scanText{text-align:center;margin:8px auto 14px;font:900 17px system-ui;letter-spacing:5px;color:#e7f2ff;text-shadow:0 0 8px #3a95ff,0 0 24px #187bed;animation:scanBreath 1s ease-in-out infinite alternate}
.track{width:min(58vw,220px);height:4px;border-radius:10px;background:rgba(24,61,104,.6);box-shadow:0 0 14px rgba(21,129,255,.16);margin:0 auto;overflow:hidden}
.progress{height:100%;width:0;background:linear-gradient(90deg,#0969d8,#3994ff,#91c2ff);box-shadow:0 0 8px #2389ff,0 0 16px #1175e8}
.scanContent{position:relative;z-index:3;min-width:220px;padding:16px 20px 20px;border-radius:14px;background:linear-gradient(100deg,rgba(7,12,18,.42),rgba(4,13,22,.24),rgba(7,12,18,.42));box-shadow:0 0 25px rgba(20,103,200,.12);backdrop-filter:blur(2px)}.resultView{text-align:center;animation:zoomIn .3s ease-out both;min-width:205px}
.arrow{font:900 100px/1 system-ui;text-shadow:0 0 25px currentColor}
.dir{font:900 33px/1.2 system-ui;letter-spacing:6px}
.resultView.up{color:#49ffa2}.resultView.down{color:#4b9eff}
@keyframes scanBreath{from{opacity:.66;letter-spacing:4px}to{opacity:1;letter-spacing:5.5px}}@keyframes verticalSweep{0%{top:-28vh;opacity:0}8%{opacity:1}87%{opacity:1}100%{top:105vh;opacity:0}}@keyframes ringBreath{0%,100%{box-shadow:0 0 5px #3894ff,0 0 9px #2489ff8c,inset 0 0 4px #5da6ff77}50%{box-shadow:0 0 7px #56a3ff,0 0 13px #2489ffb5,inset 0 0 5px #5da6ffa0}}@keyframes dialogIn{from{opacity:0;transform:translate(-50%,-48%) scale(.94)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes zoomIn{from{opacity:0;transform:scale(.83)}to{opacity:1;transform:scale(1)}}@keyframes floatAppear{from{opacity:0;transform:translate(-50%,-50%) scale(.6)}to{opacity:1;transform:translate(-50%,-50%) scale(1)}}@keyframes flamePulse{to{box-shadow:0 0 18px #308cfa,0 0 30px #267ee5ad,0 0 46px #2c88f788,inset 0 0 16px #2a89f8}}@keyframes shimmer{50%{opacity:.26}}@keyframes flicker{to{opacity:.35;transform:translateX(-3px)}}@keyframes reticle{to{transform:scale(.72)}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
#settings{top:42%;width:min(324px,calc(100vw - 32px));padding:19px 20px 20px;border-color:#30649e}
#settings:before{content:"";position:absolute;top:0;left:22px;right:22px;height:2px;background:linear-gradient(90deg,transparent,#4c9fff,transparent);box-shadow:0 1px 10px #2c8cfa88}
.settingsHero{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.settingsMark{width:46px;height:46px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 1px #51a1ff85,0 0 10px #1d82f555}
.settingsMeta{color:#7ca6d6;font:800 9px system-ui;letter-spacing:2px;text-transform:uppercase;margin-bottom:4px}
.settingsTitle{margin:0!important;font:900 19px system-ui!important}
.scanChoices{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:10px}
.scanChoices button{padding:9px 0;border:1px solid #343f49;color:#cbd1df;background:linear-gradient(180deg,#202333,#111522);border-radius:10px;font:850 12px system-ui;cursor:pointer;transition:background .18s,box-shadow .18s,border-color .18s}
.scanChoices button.active{color:#fff;background:linear-gradient(135deg,#165dad,#4293f2);border-color:#66abfb;box-shadow:0 0 10px #3491fc40}
#seconds:focus{border-color:#58a5ff;box-shadow:0 0 0 2px #3c96ff24}
@media (max-height:650px){#settings{top:48%;max-height:76vh}}

/* RA DEAGON V9 — compact red halo and active scan pulse */
.float .circle{transition:transform .24s cubic-bezier(.2,.8,.24,1), filter .24s ease;filter:drop-shadow(0 0 3px rgba(56,147,255,.36))}
.float .circle::before{content:"";position:absolute;inset:-2px;border:1.8px solid rgba(65,152,255,.93);border-radius:50%;background:none;mask:none;-webkit-mask:none;box-shadow:0 0 5px rgba(55,147,255,.52),0 0 11px rgba(32,135,255,.22),inset 0 0 4px rgba(26,127,245,.30);z-index:4;opacity:1;animation:fqSoftRing 2.4s ease-in-out infinite}
.float .circle::after{content:"";position:absolute;inset:-5px;border:1px solid rgba(77,159,255,.34);border-radius:50%;background:none;mask:none;-webkit-mask:none;box-shadow:0 0 7px rgba(41,140,255,.20);z-index:2;opacity:.5;animation:fqOuterBreath 3.1s ease-in-out infinite}
.float.scanning .circle{transform:scale(1.08);filter:drop-shadow(0 0 7px rgba(39,138,255,.65))}
.float.scanning .circle::before{border-color:#9cc9ff;animation:fqScanRing .9s ease-in-out infinite}
.float.scanning .circle::after{border-color:rgba(58,148,255,.72);animation:fqScanRipple 1.05s ease-out infinite}
@keyframes fqSoftRing{0%,100%{box-shadow:0 0 5px rgba(55,147,255,.45),0 0 10px rgba(32,135,255,.18),inset 0 0 4px rgba(26,127,245,.25)}50%{box-shadow:0 0 7px rgba(63,151,255,.59),0 0 14px rgba(37,138,255,.28),inset 0 0 5px rgba(26,127,245,.37)}}
@keyframes fqOuterBreath{0%,100%{opacity:.36;transform:scale(1)}50%{opacity:.58;transform:scale(1.025)}}
@keyframes fqScanRing{0%,100%{box-shadow:0 0 7px rgba(49,144,255,.67),0 0 13px rgba(47,143,255,.36)}50%{box-shadow:0 0 10px rgba(79,160,255,.90),0 0 22px rgba(40,139,255,.53)}}
@keyframes fqScanRipple{0%{opacity:.76;transform:scale(1)}85%,100%{opacity:0;transform:scale(1.30)}}
@media(prefers-reduced-motion:reduce){.float .circle,.float .circle::before,.float .circle::after,.float.scanning .circle{animation:none!important;transition:none!important}}

/* compact reference-video scanner */
.scanLayer{background:none;display:grid;place-items:center;padding:8px 12px 14vh;pointer-events:none}
.scanLayer:before{display:none;animation:none}
.fqScanPanel{position:relative;z-index:3;width:min(286px,calc(100vw - 24px));max-height:80vh;overflow:hidden;border:1px solid #47628a;border-radius:15px;padding:12px;background:radial-gradient(ellipse at 4% 0%,#233d60,#111c34 55%,#0a1428);box-shadow:0 13px 38px #0009,0 0 15px #3e8dff29,inset 0 1px 0 #9dc5ff33;animation:fqPanelEnter .22s ease-out both}
.fqScanHead{display:flex;gap:9px;align-items:center;color:#edf4ff;font:900 15px system-ui;letter-spacing:1.4px}
.fqScanHead img{height:33px;width:33px;border-radius:50%;object-fit:cover;box-shadow:0 0 9px #3592ff77}
.fqScanLight{margin-left:auto;width:7px;height:7px;border-radius:50%;background:#55ffae;box-shadow:0 0 8px #55ffae}
.fqScanCaption{margin:10px 0 6px;color:#a2b9dc;font:800 9px system-ui;letter-spacing:1.3px}
.scanContent{width:100%;min-width:0;padding:0;border-radius:0;background:none;box-shadow:none;backdrop-filter:none}
.fqStage{position:relative;display:grid;place-items:center;overflow:hidden;height:clamp(96px,19vh,144px);border:1px solid #345377;border-radius:10px;background:radial-gradient(ellipse,#153957,#09172e 76%);isolation:isolate}
.fqStage:before{content:"";position:absolute;inset:0;background-image:linear-gradient(#9bbdff0b 1px,transparent 1px),linear-gradient(90deg,#9bbdff0b 1px,transparent 1px);background-size:20px 20px;pointer-events:none}
.fqWave{position:relative;width:100%;height:75%;filter:drop-shadow(0 0 6px #54ccff88)}
.fqWave path{fill:none;stroke:#6be3ff;stroke-width:2;stroke-linecap:round;transform-origin:center;animation:fqWavePulse 1.5s ease-in-out infinite}
.fqWave path:nth-child(2){stroke:#59ffa7;opacity:.65;animation-delay:-.7s}
.fqSweep{position:absolute;inset:0 auto 0 -40%;width:40%;background:linear-gradient(90deg,transparent,#84ddff1c,transparent);animation:fqSweepMove 2s linear infinite}
.track{width:100%;height:3px;margin:8px 0 0;background:#233b57;box-shadow:none}
.progress{background:linear-gradient(90deg,#33a9ff,#73f9d2);box-shadow:0 0 8px #6bc9ff}
.scanText{margin:7px 0 0;font:800 10px system-ui;color:#b7d2f1;letter-spacing:2px;text-shadow:none;animation:none}
.resultView{min-width:0;width:100%;animation:zoomIn .25s ease-out both}
.fqCandle{height:clamp(65px,13vh,100px);width:54px;filter:drop-shadow(0 0 5px currentColor) drop-shadow(0 0 13px currentColor)}
.resultView.up .fqResultStage{background:radial-gradient(ellipse,#194d45,#0b1d2d 78%)}
.resultView.down .fqResultStage{background:radial-gradient(ellipse,#233a52,#131a30 78%)}
.fqResultBar{display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 10px;border:1px solid #405a7b;border-radius:9px;margin-top:8px;background:#13243a}
.resultView.up .fqResultBar{background:#12372e;border-color:#32795e}
.resultView.down .fqResultBar{background:#232e39;border-color:#446283}
.resultView .arrow{font:900 23px/1 system-ui;text-shadow:none}
.resultView .dir{font:900 18px/1.25 system-ui;letter-spacing:1.3px}
.resultView:has(.fq-order-note) .fqCandle{opacity:.25;filter:none}
.resultView:has(.fq-order-note) .fqResultBar{background:#242a3a;color:#a0c0f2;border-color:#4e6589}
.fqScanPanel .fq-order-note{max-width:100%!important;overflow-wrap:anywhere;margin:6px 0 0!important;color:#cad8ed!important}
.fqScanFooter{text-align:center;font:500 9px system-ui;color:#9caecc;margin-top:9px}
@keyframes fqPanelEnter{from{transform:scale(.96) translateY(6px);opacity:0}to{transform:none;opacity:1}}
@keyframes fqWavePulse{0%,100%{transform:scaleY(.72);opacity:.72}50%{transform:scaleY(1.06);opacity:1}}
@keyframes fqSweepMove{to{left:100%}}
@media(max-height:430px){.scanLayer{padding:5px}.fqScanPanel{padding:8px;max-height:94vh}.fqStage{height:78px}.fqCandle{height:61px}.fqScanHead img{width:26px;height:26px}.fqScanCaption{margin:5px 0}.fqScanFooter{margin-top:5px}}
@media(prefers-reduced-motion:reduce){.fqWave path,.fqSweep,.fqScanPanel{animation:none!important}}



/* RA DEAGON — electric blue brand theme; retain green/red result semantics */
.fqx{--red:#408cff;--gold:#79b8ff;--back:#07152b}
.float .circle{background:#050c1b;filter:drop-shadow(0 0 4px #377eff88)}
.circle img,.modal .headlogo,.settingsMark,.fqScanHead img{filter:none}
.float .circle::before{border-color:#60a5ff;box-shadow:0 0 7px #328cff99,0 0 15px #236bff50}
.float .circle::after{border-color:#5ea8ff66}
.float.scanning .circle{filter:drop-shadow(0 0 7px #378bff99)}
.float.scanning .circle::before{border-color:#a7d5ff}
.float.scanning .circle::after{border-color:#489dffb8}
.wordmark{border-color:#4f91ff;background:linear-gradient(180deg,#193e78,#080f21 78%);color:#eef7ff;letter-spacing:.5px;text-shadow:0 1px 2px #000,0 0 6px #367fff;box-shadow:0 0 8px #428cff55}
.modal{border-color:#416fab;background:linear-gradient(145deg,#152941,#080f21)}
.modal button.primary{background:linear-gradient(120deg,#3b8bfa,#1d4ed8);border-color:#70b1ff77}
.settingsMeta{color:#84b7ff}.settingsMark{box-shadow:0 0 0 1px #4f91ff88,0 0 13px #397bff66}
.fqScanPanel{background:radial-gradient(ellipse at 4% 0%,#244879,#101e39 52%,#081329);border-color:#4a79b9;box-shadow:0 13px 38px #0009,0 0 20px #3e8dff39,inset 0 1px 0 #9dc5ff33}
.fqScanHead img{box-shadow:0 0 10px #408cff88}
.fqScanLight{background:#68b7ff;box-shadow:0 0 9px #68b7ff}
.fqStage{border-color:#3b6091;background:radial-gradient(ellipse,#174976,#09172e 76%)}
.fqWave path:nth-child(2){stroke:#6f9bff}
.resultView.up{color:#49ffa2}.resultView.down{color:#ff4b67}
.resultView.up .fqResultStage{background:radial-gradient(ellipse,#194d45,#0b1d2d 78%)}
.resultView.down .fqResultStage{background:radial-gradient(ellipse,#52233d,#131a30 78%)}
.resultView.up .fqResultBar{background:#12372e;border-color:#32795e}
.resultView.down .fqResultBar{background:#392331;border-color:#83445a}
.resultView:has(.fq-order-note) .fqResultBar{background:#242a3a;color:#f2d5a0;border-color:#89734e}
.fqScanPanel .fq-order-note{color:#eddfca!important}
.modal .err{color:#ffc2bf}

</style>
<div class="fqx">
<div class="float hidden" id="float"><button id="button" class="circle" aria-label="RA DEAGON"><img src="${base}/candle-hack-logo.jpg" alt="RA DEAGON"></button><div class="wordmark">RA DEAGON</div></div>
<section class="modal hidden" id="settings"><button id="close" class="close" aria-label="Close">×</button><div class="settingsHero"><img class="settingsMark" src="${base}/candle-hack-logo.jpg" alt=""><div><div class="settingsMeta">RA DEAGON • CONTROL</div><h2 class="settingsTitle">Scan Settings</h2></div></div><label for="seconds">Scan duration</label><input id="seconds" type="number" inputmode="numeric" value="3" min="1" max="15"><div class="scanChoices" id="scanChoices"><button type="button" data-secs="3">3s</button><button type="button" data-secs="5">5s</button><button type="button" data-secs="7">7s</button><button type="button" data-secs="10">10s</button></div><button class="primary" id="save">SAVE SETTINGS</button><div class="notice">Double-tap the logo to open settings. UP/DOWN is a random demo result, not market analysis.</div></section>
<div id="scanLayer" class="scanLayer hidden"><article class="fqScanPanel" aria-label="RA DEAGON scanner"><header class="fqScanHead"><img src="${base}/candle-hack-logo.jpg" alt=""><div>RA DEAGON</div><span class="fqScanLight"></span></header><div class="fqScanCaption">SIGNAL SCANNER</div><div id="scanning" class="scanContent"><div class="fqStage"><svg class="fqWave" viewBox="0 0 280 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 50 Q0 5 20 50 T60 50 T100 50 T140 50 T180 50 T220 50 T260 50 T300 50"/><path d="M-20 50 Q0 92 20 50 T60 50 T100 50 T140 50 T180 50 T220 50 T260 50 T300 50"/></svg><i class="fqSweep"></i></div><div class="track"><div class="progress" id="progress"></div></div><div class="scanText">SCANNING</div></div><div id="resultView" class="resultView hidden"><div class="fqStage fqResultStage"><svg class="fqCandle" viewBox="0 0 60 100" aria-hidden="true"><line x1="30" y1="5" x2="30" y2="95" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="18" y="27" width="24" height="43" rx="2.5" fill="currentColor"/><path d="M18 31h24M18 66h24" stroke="#ffffff" stroke-opacity=".28" stroke-width="1.2"/><path d="M22 31v35" stroke="#ffffff" stroke-opacity=".16" stroke-width="2"/></svg></div><div class="fqResultBar"><div class="arrow" id="arrow"></div><div class="dir" id="dir"></div></div></div><div class="fqScanFooter">Developer : ARAFAT FX · Random demo signal</div></article></div></div>`;
const g=id=>shadow.getElementById(id);
let seconds=3,locked=false,origin=null,dragged=false,taps=0,tapTimer=0;
try{seconds=Number(localStorage.getItem('fireqx2_seconds'))||3;}catch(_){}
seconds=Math.max(1,Math.min(15,seconds));
g('seconds').value=seconds;
function open(id){g('settings').classList.toggle('hidden',id!=='settings')}
function centerLogo(){g('float').style.left='50%';g('float').style.top='50%';g('float').style.transform='translate(-50%,-50%)'}
function syncScanChoices(){const v=Number(g('seconds').value);shadow.querySelectorAll('[data-secs]').forEach(b=>b.classList.toggle('active',Number(b.dataset.secs)===v))}g('scanChoices').addEventListener('click',e=>{const b=e.target.closest('[data-secs]');if(!b)return;g('seconds').value=b.dataset.secs;syncScanChoices()});g('seconds').addEventListener('input',syncScanChoices);g('save').onclick=()=>{seconds=Math.max(1,Math.min(15,Number(g('seconds').value)||3));try{localStorage.setItem('fireqx2_seconds',seconds)}catch(_){}syncScanChoices();open('')};
g('close').onclick=()=>open('');


function visibleOrderControl(el){
 if(!el||el.disabled||el.getAttribute('aria-disabled')==='true')return false;
 const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
 const visibleW=Math.max(0,Math.min(r.right,innerWidth)-Math.max(0,r.left));
 const visibleH=Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(0,r.top));
 return r.width>=65&&r.height>=28&&r.width<=innerWidth*.96&&r.height<=innerHeight*.26
  &&visibleW>=Math.max(65,r.width*.62)&&visibleH>=Math.max(28,r.height*.70)
  &&cs.display!=='none'&&cs.visibility!=='hidden'&&Number(cs.opacity||1)>.15;
}
function accountMode(){
 // Observe the visible account selector, never infer LIVE/DEMO from the total balance.
 const path=location.pathname.toLowerCase();
 if(path.includes('/demo-trade'))return 'DEMO';
 const leaves=document.querySelectorAll('span,b,strong,small,button,div');
 const found=new Set();
 for(let i=0;i<leaves.length&&i<15000;i++){
  const el=leaves[i];if(el.childElementCount>0||!el.textContent)continue;
  const label=el.textContent.replace(/\s+/g,' ').trim().toUpperCase();
  if(!/^(DEMO|DEMO ACCOUNT|LIVE|LIVE ACCOUNT|REAL|REAL ACCOUNT)$/.test(label))continue;
  const rect=el.getBoundingClientRect();if(rect.width<5||rect.height<5||rect.top<0||rect.top>Math.max(270,innerHeight*.37))continue;
  const css=getComputedStyle(el);if(css.display==='none'||css.visibility==='hidden')continue;
  found.add(label.startsWith('DEMO')?'DEMO':'LIVE');
 }
 return found.size===1?Array.from(found)[0]:'UNKNOWN';
}
function buttonCandidates(){
 const all=Array.from(document.querySelectorAll('button,[role="button"],input[type="button"],.call-btn,.put-btn,.btn-call,.btn-put'));
 const candidates={up:[],down:[]};
 const classes=el=>typeof el.className==='string'?el.className.toLowerCase():'';
 const strip=t=>String(t||'').replace(/[↗↘↑↓⇧⇩➚➘]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
 const classify=el=>{
  const cls=classes(el);
  if(/(^|[\s_-])(call-btn|btn-call)(?=$|[\s_-])/.test(cls))return 'up';
  if(/(^|[\s_-])(put-btn|btn-put)(?=$|[\s_-])/.test(cls))return 'down';
  const texts=[el.getAttribute('aria-label'),el.getAttribute('title'),el.innerText,el.textContent,el.value];
  for(const text of texts){
   const txt=strip(text).replace(/[▴▾▲▼]/g,'').trim();
   if(/^(buy|call|up)(?: (?:trade|now|order))?$/.test(txt)||/^(?:trade|place order) (?:buy|call|up)$/.test(txt)||/^(?:ক্রয়|ক্রয়)$/.test(txt))return 'up';
   if(/^(sell|put|down)(?: (?:trade|now|order))?$/.test(txt)||/^(?:trade|place order) (?:sell|put|down)$/.test(txt)||/^(?:বিক্রয়|বিক্রয়)$/.test(txt))return 'down';
  }
  return null;
 };
 const accept=(el,dir)=>{
  if(!visibleOrderControl(el))return;
  if(!candidates[dir].includes(el))candidates[dir].push(el);
 };
 for(const el of all){
  const side=classify(el);if(side)accept(el,side);
 }
 // Modern Quotex sometimes wraps a text label in a clickable DIV rather than a BUTTON.
 const leaves=Array.from(document.querySelectorAll('span,div,p,b,strong'));
 for(let i=0;i<leaves.length&&i<15000;i++){
  const leaf=leaves[i];if(leaf.childElementCount>0)continue;
  const side=classify(leaf);if(!side)continue;
  let current=leaf;
  for(let depth=0;current&&depth<5;depth++,current=current.parentElement){
   if(!visibleOrderControl(current))continue;
   const c=getComputedStyle(current);
   const isClickable=current.matches('button,[role="button"],a,input[type="button"]')||/btn|button|call|put|trade-action/i.test(classes(current))||c.cursor==='pointer';
   if(isClickable){accept(current,side);break}
  }
 }
 return candidates;
}
function getTradeButtons(){
 const c=buttonCandidates();
 // Require exactly one spatially consistent pair, never guess based on color alone.
 const pairs=[];
 const mobile=innerWidth<850;
 for(const up of c.up)for(const down of c.down){
  if(up===down||up.contains(down)||down.contains(up))continue;
  const a=up.getBoundingClientRect(),b=down.getBoundingClientRect();
  const sameRow=Math.abs((a.top+a.bottom)/2-(b.top+b.bottom)/2)<=Math.max(85,a.height,b.height);
  const sameColumn=Math.abs((a.left+a.right)/2-(b.left+b.right)/2)<=Math.max(85,a.width,b.width)*.50;
  if(!sameRow&&!sameColumn)continue;
  if(mobile&&Math.min(a.top,b.top)<innerHeight*.42)continue;
  if(mobile&&sameRow&&a.left>=b.left)continue; // mobile shows Buy left, Sell right
  const score=(sameRow?3:1)+(mobile?Math.min(a.top,b.top)/innerHeight:Math.max(a.left,b.left)/innerWidth)+Math.min(a.width,b.width)/innerWidth;
  pairs.push({up,down,score});
 }
 pairs.sort((a,b)=>b.score-a.score);
 if(!pairs.length)return {ok:false,reason:'Buy/Sell buttons not found (UP '+c.up.length+', DOWN '+c.down.length+').'};
 // If there are overlapping candidate pairs (nested wrappers), require both top choices to lead to the same physical controls.
 if(pairs.length>1&&pairs[0].score-pairs[1].score<.04){
  const a=pairs[0],b=pairs[1];
  const ur=a.up.getBoundingClientRect(),ur2=b.up.getBoundingClientRect();
  const dr=a.down.getBoundingClientRect(),dr2=b.down.getBoundingClientRect();
  const same=Math.abs(ur.left-ur2.left)<12&&Math.abs(ur.top-ur2.top)<12&&Math.abs(dr.left-dr2.left)<12&&Math.abs(dr.top-dr2.top)<12;
  if(!same)return {ok:false,reason:'Multiple Buy/Sell areas; click stopped for safety.'};
 }
 return {ok:true,up:pairs[0].up,down:pairs[0].down};
}
async function singleSignal(){if(locked)return;locked=true;try{
 open('');g('float').classList.add('scanning');g('scanLayer').style.setProperty('--scan-seconds',seconds+'s');g('scanLayer').classList.remove('hidden');g('scanning').classList.remove('hidden');g('resultView').classList.add('hidden');g('progress').style.transition='none';g('progress').style.width='0%';void g('progress').offsetWidth;g('progress').style.transition='width '+seconds+'s linear';g('progress').style.width='100%';
 await new Promise(resolve=>setTimeout(resolve,seconds*1000));
 g('scanning').classList.add('hidden');g('resultView').classList.remove('hidden');
 const v=new Uint8Array(1);crypto.getRandomValues(v);const up=(v[0]&1)===0;
 g('resultView').className='resultView '+(up?'up':'down');
 g('arrow').textContent=up?'↗':'↘';g('dir').textContent=up?'UP':'DOWN';
 const oldHint=g('resultView').querySelector('.fq-order-note');if(oldHint)oldHint.remove();
 await new Promise(resolve=>setTimeout(resolve,2700));g('scanLayer').classList.add('hidden');
 }finally{g('float').classList.remove('scanning');locked=false}}
function tapped(){taps++;clearTimeout(tapTimer);tapTimer=setTimeout(()=>{const n=taps;taps=0;if(n>1){if(!locked){g('seconds').value=seconds;syncScanChoices();open('settings')}}else singleSignal()},290)}
const btn=g('button'),float=g('float');
btn.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;const r=float.getBoundingClientRect();origin={x:e.clientX,y:e.clientY,left:r.left,top:r.top};dragged=false;btn.setPointerCapture(e.pointerId)});
btn.addEventListener('pointermove',e=>{if(!origin)return;const dx=e.clientX-origin.x,dy=e.clientY-origin.y;if(Math.hypot(dx,dy)>7)dragged=true;if(dragged){float.style.left=Math.max(10,Math.min(innerWidth-70,origin.left+dx))+'px';float.style.top=Math.max(10,Math.min(innerHeight-95,origin.top+dy))+'px';float.style.transform='none'}});
btn.addEventListener('pointerup',()=>{if(!origin)return;origin=null;if(!dragged)tapped();dragged=false});
btn.addEventListener('pointercancel',()=>{origin=null;dragged=false});
syncScanChoices();centerLogo();g('float').classList.remove('hidden');
})();