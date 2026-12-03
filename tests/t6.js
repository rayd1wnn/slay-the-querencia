const { chromium } = require('playwright');
const SP='/tmp/claude-0/-home-claude/8992808c-c642-5e36-9f51-606238864d28/scratchpad/';
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:860}});
  const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' | '+(e.stack||'').split('\n').slice(0,3).join(' <- ')));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(1000);
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const res=await p.evaluate(()=>{
    const S=__SQ,out={};
    window.__bot=(S,i)=>{const P=S.P;P.hp=P.maxhp;let ne=null,nd=1e9;
      for(const e of S.E){const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<nd){nd=d;ne=e;}}
      for(const k of ['KeyW','KeyA','KeyS','KeyD','Space'])S.keys[k]=false;
      if(ne){S.aimAt(ne.x,ne.y-ne.def.h*.35);const dx=P.x-ne.x,dy=P.y-ne.y;
        if(nd<200){if(dx>20)S.keys.KeyD=true;else if(dx<-20)S.keys.KeyA=true;if(dy>20)S.keys.KeyS=true;else if(dy<-20)S.keys.KeyW=true;}
        else{S.keys.KeyA=Math.sin(i/40)>0;S.keys.KeyW=Math.cos(i/55)>.3;}}
      if(S.G.state==='levelup')S.pickChoice(Math.floor(Math.random()*3));};
    // testa cada arma isolada, nível 1 e evoluída
    const ids=Object.keys(S.WDEF);
    for(const id of ids){for(const evo of [false,true]){
      S.P.weapons={};S.P.weapons[id]={lvl:evo?6:3,cd:0,bonus:0,evo};S.E.length=0;S.EP.length=0;S.G.wave=6;S.G.queue=[];S.G.cleared=false;S.startWave(6);
      let k0=S.G.kills;
      for(let i=0;i<60*14;i++){if(S.G.state==='over')break;window.__bot(S,i);S.step(1/60);}
      out[id+(evo?'*':'')]=S.G.kills-k0;
    }}
    return out;});
  console.log(JSON.stringify(res));
  // todas as armas juntas + todas as melhorias
  const r2=await p.evaluate(()=>{const S=__SQ;S.startGame();const ids=Object.keys(S.WDEF);S.P.slots=15;ids.forEach(id=>S.P.weapons[id]={lvl:6,cd:0,bonus:0,evo:true});
    for(const id in S.PASS){S.P.pass[id]=1;S.PASS[id].apply(1.6);}S.P.revives=1;
    S.G.wave=7;S.G.queue=[];S.startWave(8);
    for(let i=0;i<60*40;i++){window.__bot(S,i);S.step(1/60);if(i===1200){S.render();}}
    S.render();return {w:S.G.wave,kills:S.G.kills,st:S.G.state,hp:Math.round(S.P.hp)};});
  console.log(JSON.stringify(r2));
  await p.screenshot({path:SP+'x1.png'});
  console.log(errs.join('\n')||'no errors'); await b.close();
})();
