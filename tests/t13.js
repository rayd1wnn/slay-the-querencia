const { chromium } = require('playwright');
const SP='/tmp/claude-0/-home-claude/8992808c-c642-5e36-9f51-606238864d28/scratchpad/';
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1300,height:820}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message+(e.stack||'').split('\n')[1]));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(900);
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  // onda 1 até a loja
  let r=await p.evaluate(()=>{const S=__SQ,o={};
    S.P.hp=1e9;S.P.maxhp=1e9;S.P.dmg=50;
    let g=0;while(S.G.state==='play'&&g++<4000){S.step(1/30);if(S.G.state==='levelup'){S.pickChoice(0);}}
    o.state=S.G.state;o.wave=S.G.wave;o.gold=S.P.gold;o.stock=(S.G.shopStock||[]).map(i=>i&&[i.name,i.price,i.t,i.r]);return o;});
  console.log(JSON.stringify(r));
  await p.screenshot({path:SP+'shop1.png'});
  r=await p.evaluate(()=>{const S=__SQ,o={};S.P.gold=500;
    S.G.shopStock[0]&&(S.G.shopStock[0].locked=true);const k0=S.G.shopStock[0]&&S.G.shopStock[0].key;
    S.shopReroll();o.lockKept=S.G.shopStock[0]&&S.G.shopStock[0].key===k0;
    for(let i=0;i<4;i++)S.shopBuy(i);o.goldAfter=S.P.gold;o.weapons=Object.keys(S.P.weapons);o.sold=S.G.shopStock.map(i=>i&&i.sold);
    S.renderShop();return o;});
  console.log(JSON.stringify(r));
  await p.screenshot({path:SP+'shop2.png'});
  await p.keyboard.press('Enter');await p.waitForTimeout(100);
  r=await p.evaluate(()=>({state:__SQ.G.state,wave:__SQ.G.wave}));console.log(JSON.stringify(r));
  // boss + baú
  r=await p.evaluate(()=>{const S=__SQ,o={};S.G.wave=4;S.startWave(5);S.P.hp=1e9;S.P.maxhp=1e9;S.P.dmg=80;
    let g=0;while(S.CHEST.length===0&&g++<6000){S.step(1/30);if(S.G.state==='levelup')S.pickChoice(0);}
    o.chest=S.CHEST.length;o.gold=S.P.gold;S.render();return o;});
  console.log(JSON.stringify(r));
  await p.screenshot({path:SP+'chest1.png'});
  r=await p.evaluate(()=>{const S=__SQ,o={};const c=S.CHEST[0];S.G.state='play';S.P.pending=0;S.GM.length=0;S.P.xp=0;S.P.x=c.x;S.P.y=c.y;S.G.queue.length=0;S.E.length=0;
    S.G.inter=99;for(let i=0;i<60&&S.G.state==='play';i++)S.step(1/30);o.state=S.G.state;o.chestN=S.G.chestN;o.pend=S.P.pending;
    o.cards=S.G.choices.map(c=>c.r+':'+c.name);o.rr=S.P.rr;o.ban=S.P.ban;return o;});
  console.log(JSON.stringify(r));
  await p.screenshot({path:SP+'chest2.png'});
  r=await p.evaluate(()=>{const S=__SQ,o={};
    S.rerollLvl();o.rr=S.P.rr;const k=S.G.choices[1].key;S.toggleBan();S.pickChoice(1);o.banned=S.P.banned.has(k);o.ban=S.P.ban;o.newKey=S.G.choices[1].key;
    S.pickChoice(0);S.pickChoice(0);S.pickChoice(0);o.state=S.G.state;o.pend=S.P.pending;o.chestN=S.G.chestN;return o;});
  console.log(JSON.stringify(r),errs.join('|')||'no errors');
  await b.close();
})();
