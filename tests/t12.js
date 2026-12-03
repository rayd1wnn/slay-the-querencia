const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1200,height:800}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file:///home/claude/game/index.html'); await p.waitForTimeout(900);
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const r=await p.evaluate(()=>{const S=__SQ,o={};
    S.G.wave=3;let up=0,nw=0,ps=0,evo=0;const N=600;
    for(let i=0;i<N;i++)for(const c of S.buildChoices()){if(c.tag.startsWith('Arma'))up++;else if(c.tag.startsWith('Nova'))nw++;else if(c.tag.startsWith('Evolu'))evo++;else ps++;}
    o.freq={up:up/N,nova:nw/N,outros:ps/N,evo};
    // subir a adaga até 6 pelas cartas
    let g=0;while(!S.P.weapons.faca.evo&&g++<400){const ch=S.buildChoices();const k=ch.findIndex(c=>c.tag.startsWith('Arma')&&c.icon==='faca');
      if(k>=0){S.G.choices=ch;S.G.state='levelup';S.P.pending=1;S.pickChoice(k);}}
    o.faca={lvl:S.P.weapons.faca.lvl,evo:S.P.weapons.faca.evo};
    S.P.weapons.faca.lvl=5;S.G.choices=[{apply:()=>{S.P.weapons.faca.lvl=6;}}];
    return o;});
  console.log(JSON.stringify(r),errs.join('|')||'no errors');await b.close();
})();
