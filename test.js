"use strict";
const fs=require("fs"),path=require("path");
const dir=__dirname;
let pass=0,fail=0;
function ok(cond,name){if(cond){pass++;}else{fail++;console.log("FAIL:",name);}}
function eq(a,b,name){ok(a===b,name+" (got "+JSON.stringify(a)+", want "+JSON.stringify(b)+")");}

const files=fs.readdirSync(dir).sort();
eq(files.length,9,"exactly 9 files");
["index.html","icon.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js"]
 .forEach(f=>ok(files.includes(f),"has "+f));
const html=fs.readFileSync(path.join(dir,"index.html"),"utf8");
const readme=fs.readFileSync(path.join(dir,"README.md"),"utf8");

// Style / spec
ok(html.includes("v1000.0"),"v1000.0");
ok(html.includes("A$20/month"),"A$20/month");
ok(html.includes("By Joel Garland"),"By Joel Garland");
ok(html.includes("15.5px"),"smaller clearer font");
ok(html.includes("How it works — picture guide"),"picture guide");
ok(html.includes('class="bottomwheel"'),"bottom horizontal scroll wheel");
ok(!html.includes('class="rail"')&&!html.includes(".rail{"),"left rail removed");
ok(html.includes("position:fixed")&&html.includes("bottom:0")&&html.includes("overflow-x:auto"),"fixed bottom bar scrolls sideways");
ok(html.includes('addEventListener("wheel"')&&html.includes("bottomWheel.scrollLeft+=e.deltaY")&&html.includes("e.preventDefault()"),"mouse wheel converts to horizontal scroll");
ok(html.includes("-webkit-overflow-scrolling:touch")&&html.includes("touch-action:pan-x"),"swipe sideways on touch");
ok(html.includes("scrollActiveIntoView")&&html.includes('b.setAttribute("aria-current","page")'),"active button highlighted and scrolled into view");
ok(html.includes("padding:12px 8px 128px"),"bottom padding clears fixed bar");
ok(html.includes("AI-generated illustration — not a photograph"),"AI picture labelled");
ok(!/https?:\/\//.test(html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,"")),"no external URLs except Stripe/PayPal subscription");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(!/<script[^>]+src=/.test(html),"no external scripts");
ok(!/<link[^>]+rel="stylesheet"/.test(html),"no external stylesheet");
const iconB64=fs.readFileSync(path.join(dir,"icon.webp")).toString("base64");
ok(html.split(iconB64).length-1>=3,"icon embedded favicon+touch+watermark byte-for-byte");

// Features present
["Human Roman pieces","EMPEROR","EMPRESS","CENTURION","AUGUR","GLADIATOR","LEGIONARY",
 "Undo","Pause","Hint","Flip board","New game","Camera","White view","Black view","Top down",
 "Low cinematic","Side angle","tilt","yaw","zoom","difficulty","Resign","Copy moves",
 "No online play","not real people","localStorage","prefers-reduced-motion"]
 .forEach(s=>ok(html.includes(s),"feature: "+s));
["humanBtn","undoBtn","pauseBtn","resumeBtn","hintBtn","flipBtn","newBtn","board","pauseveil","moveList"]
 .forEach(id=>ok(html.includes('id="'+id+'"'),"id "+id));

// Extract pure logic and test it
const start=html.indexOf("const ChessLogic=");
const end=html.indexOf("/* ===== UI ===== */");
ok(start>=0&&end>start,"logic block found");
const ChessLogic=eval(html.slice(start,end)+";ChessLogic;");
const L=ChessLogic;
let st=L.startState();
eq(st.board.filter(Boolean).length,32,"32 pieces at start");
eq(L.legalMoves(st).length,20,"20 opening moves");
eq(L.status(st).over,false,"not over at start");

// Fool's mate: f3 e5 g4 Qh4#
function play(st,names){
  for(const want of names){
    const m=L.legalMoves(st).find(m=>L.moveName(st,m)===want);
    if(!m)throw new Error("move not found: "+want+" in "+L.legalMoves(st).map(m=>L.moveName(st,m)).join(","));
    st=L.applyMove(st,m);
  }
  return st;
}
let mate=play(L.startState(),["f3","e5","g4","Qh4#"]);
let ms=L.status(mate);
ok(ms.over&&ms.result==="b"&&ms.reason==="checkmate","fool's mate is checkmate for Black");

// Castling both sides, and not through check
let castle=play(L.startState(),["e4","e5","Nf3","Nc6","Bc4","Bc5","O-O","Nf6"]);
eq(castle.board[62].t,"k","white king castled to g1");
eq(castle.board[61].t,"r","white rook on f1 after O-O");
let castleQ=play(L.startState(),["d4","d5","Nc3","Nc6","Bf4","Bf5","Qd2","Qd7","O-O-O"]);
eq(castleQ.board[58].t,"k","white king castled to c1");
eq(castleQ.board[59].t,"r","white rook on d1 after O-O-O");

// En passant
let ep=play(L.startState(),["e4","a6","e5","d5","exd6"]);
eq(ep.board[19].t,"p","en passant pawn lands d6");
eq(ep.board[27],null,"en passant captured pawn removed");

// Promotion choice (all four offered)
let promoSt=L.startState();
promoSt.board=new Array(64).fill(null);
promoSt.board[8]={t:"p",c:"w"};promoSt.board[60]={t:"k",c:"w"};promoSt.board[4]={t:"k",c:"b"};
promoSt.turn="w";promoSt.castling={wK:false,wQ:false,bK:false,bQ:false};
const promos=L.legalMoves(promoSt).filter(m=>m.promotion);
eq(promos.length,4,"four promotion choices");
eq(L.applyMove(promoSt,promos.find(m=>m.promotion==="n")).board[0].t,"n","underpromote to knight (gladiator)");

// Pinned piece cannot expose king
let pin=L.startState();
pin.board=new Array(64).fill(null);
pin.board[60]={t:"k",c:"w"};pin.board[52]={t:"n",c:"w"};pin.board[4]={t:"r",c:"b"};pin.board[0]={t:"k",c:"b"};
pin.turn="w";pin.castling={wK:false,wQ:false,bK:false,bQ:false};
ok(!L.legalMoves(pin).some(m=>m.from===52),"pinned knight has no moves");

// Stalemate
let stale=L.startState();
stale.board=new Array(64).fill(null);
stale.board[0]={t:"k",c:"b"};stale.board[10]={t:"q",c:"w"};stale.board[18]={t:"k",c:"w"};
stale.turn="b";stale.castling={wK:false,wQ:false,bK:false,bQ:false};
let ss=L.status(stale);
ok(ss.over&&ss.result==="draw"&&ss.reason==="stalemate","stalemate is a draw");

// Insufficient material + 50-move
let bare=L.startState();
bare.board=new Array(64).fill(null);
bare.board[60]={t:"k",c:"w"};bare.board[4]={t:"k",c:"b"};bare.turn="w";
eq(L.status(bare).reason,"insufficient material","K vs K draw");
let fifty=play(L.startState(),["Nf3","Nf6"]);fifty.half=100;
eq(L.status(fifty).reason,"50-move rule","50-move draw");

// Bot: finds mate in 1, captures hanging queen, legal at all depths
let mateIn1=play(L.startState(),["f3","e5","g4"]);
eq(L.moveName(mateIn1,L.bestMove(mateIn1,2,0)),"Qh4#","bot finds mate in 1");
let hang=L.startState();
hang.board=new Array(64).fill(null);
hang.board[60]={t:"k",c:"w"};hang.board[4]={t:"k",c:"b"};
hang.board[27]={t:"q",c:"b"};hang.board[36]={t:"p",c:"w"};
hang.turn="w";hang.castling={wK:false,wQ:false,bK:false,bQ:false};
eq(L.bestMove(hang,2,0).capture,"q","bot captures hanging queen");
for(const d of[1,2,3]){
  const m=L.bestMove(L.startState(),d,0);
  ok(m&&L.legalMoves(L.startState()).some(x=>x.from===m.from&&x.to===m.to),"bot depth "+d+" legal");
}
// Bot vs bot short game stays legal
let game=L.startState();
for(let i=0;i<24;i++){
  const s=L.status(game);if(s.over)break;
  const m=L.bestMove(game,2,20);
  ok(!!m,"bot game move "+i+" exists");
  game=L.applyMove(game,m);
}
ok(game.board.filter(p=>p&&p.t==="k").length===2,"both kings survive bot game");

// Evaluation sanity
eq(L.evaluate(L.startState().board),0,"start position evaluates level");
// Big board / focus / label fixes
ok(html.includes("width:min(100%,760px)"),"board full container width not viewport");
ok(!html.includes("94vw"),"board no longer 94vw");
ok(html.includes("game-focus"),"game focus mode");
ok(html.includes("enterGameFocus"),"Play enters game focus");
ok(html.includes("requestFullscreen"),"fullscreen attempted with fallback");
ok(html.includes('id="bigBtn"')&&html.includes('id="exitBigBtn"'),"big/exit buttons");
ok(html.includes('"EMP"')&&html.includes('"CENT"')&&html.includes('"GLAD"')&&html.includes('"LEG"'),"short Roman labels");
ok(html.includes("ROMAN[p.t][2]"),"board uses short label");
ok(html.includes("max-width:96%"),"label capped to square");
ok(html.includes("romanLegend"),"Roman label legend");
ok(readme.includes("Big board"),"README documents big board");
ok(readme.includes("Human Roman pieces"),"README documents Roman toggle");
ok(readme.includes("No online play")||readme.includes("no online"),"README honest limits");


// Board scrolls up/down only; controls inside the board
ok(html.includes("touch-action:pan-y"),"board touch scrolls up/down only");
ok(html.includes("overscroll-behavior-x:none"),"no sideways overscroll");
ok(!html.includes("drag.yaw"),"drag does not swing sideways");
const stageHtml=html.slice(html.indexOf('id="stage"'),html.indexOf('id="trayBottom"'));
["boardControls","undoBtn","pauseBtn","hintBtn","newBtn","flipBtn","humanBtn","soundBtn","bigBtn","promo"]
 .forEach(id=>ok(stageHtml.includes('id="'+id+'"'),"inside board: "+id));
["Game","Learn","Support"].forEach(g=>ok(html.includes('<div class="wheelGroup" role="presentation">'+g+"</div>")&&html.includes('data-category="'+g+'"'),"inline category label: "+g));
["play","guide","help"].forEach(pg=>ok(html.includes('data-page="'+pg+'"'),"wheel button: "+pg));
ok(html.includes('id="bottomWheel"')&&html.indexOf('id="bottomWheel"')>html.indexOf("</main>"),"wheel sits after main, not a left rail");
ok(readme.includes("bottom horizontal scroll wheel"),"README documents bottom scroll wheel");
ok(!readme.includes("left rail")&&!readme.includes("left scrolling"),"README no left rail");
console.log(pass+" passed, "+fail+" failed");
process.exit(fail?1:0);
