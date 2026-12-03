const { chromium } = require('playwright');
const SP='/tmp/claude-0/-home-claude/8992808c-c642-5e36-9f51-606238864d28/scratchpad/';
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:860}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message+(e.stack||'').split('\n')[1]));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(900);
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const r=await p.evaluate(()=>{const S=__SQ,out={};
    const test=(deflect,wid)=>{S.P.deflect=deflect;S.P.weapons={[wid]:{lvl:3,cd:0,bonus:0}};S.P.hp=S.P.maxhp;S.P.inv=0;S.E.length=0;S.EP.length=0;S.G.queue=[];S.G.wave=3;S.G.cleared=false;S.G.inter=99;
      // um inimigo parado perto para o golpe disparar e vários projéteis vindo em direção ao jogador
      const e=S.spawnEnemy('gaucho',S.P.x+60,S.P.y,{});e.spawnT=0;e.spd=0;e.hp=1e6;e.maxhp=1e6;
      S.aimAt(S.P.x+100,S.P.y-14);let broke=0;const n0=S.EP.length;
      for(let k=0;k<6;k++){S.EP.push({x:S.P.x+160+k*40,y:S.P.y-14,vx:-260,vy:0,t:0,life:3,dmg:10,r:7,col:'#8fe0ff'});}
      const hp0=S.P.hp;for(let i=0;i<120;i++){S.step(1/60);}
      return {left:S.EP.length,hpLost:Math.round(hp0-S.P.hp)};};
    out.semRebate=test(0,'faca');out.faca=test(1,'faca');out.facao=test(1,'facao');out.lanca=test(1,'lanca');out.rebenque=test(1,'rebenque');
    // esporas
    S.P.deflect=1;S.P.weapons={esporas:{lvl:3,cd:0,bonus:0}};S.E.length=0;S.EP.length=0;S.P.hp=S.P.maxhp;
    for(let k=0;k<8;k++)S.EP.push({x:S.P.x+200+k*30,y:S.P.y-12,vx:-200,vy:0,t:0,life:3,dmg:10,r:7,col:'#8fe0ff'});
    const hp0=S.P.hp;for(let i=0;i<180;i++)S.step(1/60);out.esporas={left:S.EP.length,hpLost:Math.round(hp0-S.P.hp)};
    // oferta: só Lendária e só com arma corpo a corpo
    S.startGame();S.G.wave=6;let seen=0,rar=new Set();for(let i=0;i<400;i++){for(const c of S.buildChoices())if(c.name==='Rebate de Facão'){seen++;rar.add(c.r);}}
    out.oferta={vezes:seen,raridades:[...rar]};
    S.P.weapons={revolver:{lvl:1,cd:0,bonus:0}};let s2=0;for(let i=0;i<300;i++)for(const c of S.buildChoices())if(c.name==='Rebate de Facão')s2++;out.semMelee=s2;
    return out;});
  console.log(JSON.stringify(r,null,1),errs.join('|')||'no errors');await b.close();
})();
