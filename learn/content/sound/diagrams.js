const s="var(--ink-strong)",f="var(--secondary-lighter)",u="var(--secondary-light)",m="var(--accent-sea-green)",c="var(--accent-blue)",y="var(--accent-gold)",h="var(--accent-maroon)",w="var(--dg-metal, #2c312b)",M={[m]:"var(--dg-green-ink, var(--accent-sea-green))",[c]:"var(--dg-blue-ink, var(--accent-blue))",[y]:"var(--dg-gold-ink, var(--accent-gold))",[h]:"var(--dg-red-ink, var(--accent-maroon))"},i=(o,e,t,{size:n=14,fill:r=f,anchor:a="start",weight:l=400}={})=>{const g=M[r]||r,d=l>=500?"roboto-medium, roboto-regular, sans-serif":"roboto-regular, sans-serif";return`<text x="${o}" y="${e}" font-size="${Math.max(15,Math.round(n*1.15))}" fill="${g}" text-anchor="${a}" font-weight="${l>=500?500:400}" font-family="${d}">${t}</text>`},p=(o,e,t)=>`<svg viewBox="0 0 ${o} ${e}" role="img" xmlns="http://www.w3.org/2000/svg">${t}</svg>`,k=(o,e,t,n,r=f)=>{const a=Math.atan2(n-e,t-o),l=(g,d)=>[t-9*Math.cos(a+d*.45),n-9*Math.sin(a+d*.45)].map(v=>Math.round(v*10)/10).join(",");return`<line x1="${o}" y1="${e}" x2="${t}" y2="${n}" stroke="${r}" stroke-width="1.75"/><polygon points="${t},${n} ${l(0,1)} ${l(0,-1)}" fill="${r}"/>`},z=(o,e)=>`<g fill="${w}" stroke="${s}" stroke-width="1.75" stroke-linejoin="round">
  <circle cx="${o}" cy="${e+12}" r="12"/><path d="M${o-8} ${e+22} L${o-4} ${e+62} L${o+4} ${e+62} L${o+8} ${e+22} Z"/></g>
  <path d="M${o-8} ${e+8} H${o+8} M${o-10} ${e+14} H${o+10}" stroke="${s}" stroke-width="1" opacity=".55"/>`,x=(o,e,t=54,n=76)=>`<rect x="${o}" y="${e}" width="${t}" height="${n}" rx="4" fill="${w}" stroke="${s}" stroke-width="1.75"/>
  <circle cx="${o+t/2}" cy="${e+n*.66}" r="${t*.3}" fill="none" stroke="${s}" stroke-width="1.5"/><circle cx="${o+t/2}" cy="${e+n*.66}" r="${t*.1}" fill="${s}" opacity=".6"/>
  <circle cx="${o+t/2}" cy="${e+n*.22}" r="${t*.12}" fill="none" stroke="${s}" stroke-width="1.5"/>`,$=(o,e=60,t=680)=>Math.round((e+(t-e)*Math.log10(o/20)/3)*10)/10;export const SOUND_DIAGRAMS={"snd-strip":()=>{const o=[["Gain",["how much","gets in"]],["High-pass",["takes off","rumble"]],["EQ",["shapes","the tone"]],["Mute",["on","or off"]],["Fader",["how loud","it is"]]],e=t=>112+t*104;return p(720,258,`
      ${z(46,46)}
      ${i(46,140,"mic",{anchor:"middle",fill:s,weight:500})}
      ${o.map(([t,n],r)=>`
        <rect x="${e(r)}" y="58" width="84" height="44" rx="6" fill="none" stroke="${r===0||r===4?m:s}" stroke-width="${r===0||r===4?2.25:1.5}"/>
        ${i(e(r)+42,86,t,{anchor:"middle",fill:s,weight:500,size:14})}
        ${n.map((a,l)=>i(e(r)+42,126+l*18,a,{anchor:"middle",size:12})).join("")}
        ${r<o.length-1?k(e(r)+86,80,e(r+1)-4,80):""}`).join("")}
      ${k(72,80,e(0)-4,80)}
      ${k(e(4)+86,80,636,80)}
      ${x(640,42)}
      ${i(667,140,"house",{anchor:"middle",fill:s,weight:500})}
      <path d="M${e(3)+94} 80 V206 H${e(4)+4}" fill="none" stroke="${c}" stroke-width="1.75" stroke-dasharray="5 4"/>
      ${k(e(4)-2,206,e(4)+8,206,c)}
      <rect x="${e(4)+10}" y="186" width="84" height="40" rx="6" fill="none" stroke="${c}" stroke-width="1.5"/>
      ${i(e(4)+52,211,"Mon 1",{anchor:"middle",fill:s,weight:500,size:14})}
      ${i(e(3)+86,248,"monitor send: taken before the fader",{anchor:"end",size:12,fill:c})}
    `)},"snd-hpf":()=>{const e=[];for(let t=0;t<=120;t+=1){const n=20*1e3**(t/120),r=-10*Math.log10(1+(130/n)**4);e.push(`${$(n)},${Math.round((70-r*3)*10)/10}`)}return p(720,236,`
      <rect x="60" y="30" width="${$(110)-60}" height="150" fill="${h}" fill-opacity=".1"/>
      <line x1="60" y1="70" x2="680" y2="70" stroke="${u}" stroke-dasharray="4 3"/>
      <line x1="60" y1="180" x2="680" y2="180" stroke="${f}" stroke-width="1.25"/>
      <polyline points="${e.join(" ")}" fill="none" stroke="${m}" stroke-width="3"/>
      ${[50,100,200,500,1e3,2e3,5e3,1e4].map(t=>`<line x1="${$(t)}" y1="180" x2="${$(t)}" y2="186" stroke="${f}"/>${i($(t),204,t>=1e3?`${t/1e3}k`:String(t),{anchor:"middle",size:12})}`).join("")}
      ${i(370,228,"pitch, Hz →",{anchor:"middle",size:12})}
      ${i($(46),150,"thumps,",{anchor:"middle",size:12,fill:h})}
      ${i($(46),168,"rumble",{anchor:"middle",size:12,fill:h})}
      ${i($(150),52,"the corner, about 130 Hz",{size:12,fill:m})}
      <path d="M${$(110)} 108 V100 H${$(1e4)} V108" fill="none" stroke="${s}" stroke-width="1.25"/>
      ${i(($(110)+$(1e4))/2,128,"a voice lives here, untouched",{anchor:"middle",fill:s,weight:500,size:13})}
    `)},"snd-six-words":()=>p(720,214,`
      <line x1="60" y1="110" x2="680" y2="110" stroke="${u}" stroke-width="1.25"/>
      ${[["Rumble","under 100 Hz",20,100,h,"up"],["Mud","200–400 Hz",200,400,y,"down"],["Boxy","500 Hz–1 kHz",500,1e3,c,"up"],["Presence","2–5 kHz",2e3,5e3,m,"down"],["Sibilance","5–8 kHz",5e3,8e3,h,"up"],["Air","10 kHz and up",1e4,2e4,c,"down"]].map(([e,t,n,r,a,l])=>{const g=($(n)+$(r))/2,d=l==="up";return`<rect x="${$(n)}" y="92" width="${Math.max(6,$(r)-$(n))}" height="36" rx="3" fill="${a}" fill-opacity=".22" stroke="${a}" stroke-width="1.5"/>
          ${i(g,d?56:158,e,{anchor:"middle",fill:a,weight:500,size:14})}
          ${i(g,d?76:178,t,{anchor:"middle",size:12})}`}).join("")}
      ${i(60,204,"← low",{size:12})}${i(680,204,"high →",{anchor:"end",size:12})}
    `),"snd-loop":()=>p(720,244,`
    ${z(150,70)}
    <rect x="300" y="160" width="120" height="50" rx="5" fill="${w}" stroke="${s}" stroke-width="1.75"/>
    ${[0,1,2,3,4,5].map(o=>`<line x1="${318+o*17}" y1="172" x2="${318+o*17}" y2="198" stroke="${s}" stroke-width="1.25" opacity=".6"/><rect x="${313+o*17}" y="${180-o%3*4}" width="10" height="6" rx="1" fill="${s}" opacity=".7"/>`).join("")}
    ${x(540,54)}
    ${k(192,150,294,184)}
    ${k(426,184,530,122)}
    <path d="M536 66 C470 8 260 8 182 66" fill="none" stroke="${h}" stroke-width="2.25" stroke-dasharray="6 5"/>
    ${k(196,56,180,68,h)}
    ${i(150,160,"the mic hears it",{anchor:"middle",fill:s,weight:500,size:13})}
    ${i(360,234,"the board makes it louder",{anchor:"middle",fill:s,weight:500,size:13})}
    ${i(567,154,"the speaker plays it",{anchor:"middle",fill:s,weight:500,size:13})}
    ${i(360,62,"and the mic hears it again",{anchor:"middle",fill:h,weight:500,size:13})}
    ${i(360,108,"each trip around, one pitch",{anchor:"middle",size:12})}
    ${i(360,128,"gets louder: a ring",{anchor:"middle",size:12})}
  `)};
