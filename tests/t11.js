const { chromium } = require('playwright');
const SP='/tmp/claude-0/-home-claude/8992808c-c642-5e36-9f51-606238864d28/scratchpad/';
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:860}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message+(e.stack||'').split('\n')[1]));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(900);
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const r=await p.evaluate(()=>{const S=__SQ,out={};
    // oferta de pactos embruxados
    S.G.wave=3;const seen={};for(let i=0;i<400;i++)for(const c of S.buildChoices())if(c.tag.startsWith('Pacto'))seen[c.name]=(seen[c.name]||0)+1;out.oferta=seen;
    // antes do embruxamento
    S.G.wave=2;S.startWave(2);S.step(.1);const e0=S.spawnEnemy('gaucho',S.P.x+300,S.P.y,{});out.normal={hp:e0.hp,dmg:e0.dmg,spd:Math.round(e0.spd),hex:!!e0.hex};
    for(let i=0;i<3;i++)S.addHex();S.step(.1);out.apos3={hexed:S.G.hexed,dark:S.G.dark};
    S.addHex();S.step(.1);out.apos4={hexed:S.G.hexed};
    for(let i=0;i<70;i++)S.step(.05);out.dark=S.G.dark;
    out.antigo={hp:Math.round(e0.hp),hex:!!e0.hex};
    const e1=S.spawnEnemy('gaucho',S.P.x-300,S.P.y,{});out.novo={hp:Math.round(e1.hp),dmg:+e1.dmg.toFixed(1),spd:Math.round(e1.spd),hex:!!e1.hex};
    S.spawnEnemy('tropeiro',S.P.x+120,S.P.y-60,{});S.spawnEnemy('cavalo',S.P.x-140,S.P.y+70,{});S.spawnEnemy('alma',S.P.x+60,S.P.y+90,{});
    S.G.bossN=1;const bo=S.spawnEnemy('lobisomem',S.P.x+200,S.P.y-120,{});out.boss={hp:Math.round(bo.hp),hex:!!bo.hex};
    S.render();return out;});
  console.log(JSON.stringify(r));
  await p.screenshot({path:SP+'hex_night.png'});
  // pausa e HUD de sheet
  const r2=await p.evaluate(()=>{const S=__SQ;for(let i=0;i<200;i++)S.step(1/60);S.render();return S.G.state+' hp '+Math.round(S.P.hp);});
  console.log(r2, errs.join('|')||'no errors');
  await p.screenshot({path:SP+'hex_night2.png'});
  await b.close();
})();
