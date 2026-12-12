const r="var(--ink-strong)",d="var(--secondary-lighter)",V="var(--secondary-light-alt)",I="var(--secondary-light)",w="var(--accent-sea-green)",k="var(--accent-blue)",y="var(--accent-gold)",O="var(--accent-maroon)",c="var(--dg-metal, #2c312b)",b="var(--dg-metal-dark, #1a1d19)",Z="var(--ln-panel, #1f221d)",J={[w]:"var(--dg-green-ink, var(--accent-sea-green))",[k]:"var(--dg-blue-ink, var(--accent-blue))",[y]:"var(--dg-gold-ink, var(--accent-gold))",[O]:"var(--dg-red-ink, var(--accent-maroon))"},f=`stroke="${r}" stroke-width="1.75" stroke-linejoin="round"`,t=(e,o,i,{size:l=14,fill:h=d,anchor:s="start",weight:n=500}={})=>{const a=J[h]||(h===V?d:h),p=n>=600?"roboto-medium, roboto-regular, sans-serif":"roboto-regular, sans-serif";return`<text x="${e}" y="${o}" font-size="${Math.round(Math.max(15,l*1.15))}" fill="${a}" text-anchor="${s}" font-weight="${n>=600?500:400}" font-family="${p}">${i}</text>`},P=(e,o,i,l="",h="start")=>`${t(e,o,i,{anchor:h,fill:r,weight:600,size:15})}${l?[].concat(l).map((s,n)=>t(e,o+18*(n+1),s,{anchor:h,size:13})).join(""):""}`,M=(...e)=>{const[o,i]=e[0];return`<polyline points="${e.map(l=>l.join(",")).join(" ")}" fill="none" stroke="${d}" stroke-width="1"/><circle cx="${o}" cy="${i}" r="2.8" fill="${r}" stroke="${Z}" stroke-width="1"/>`},L=(e,o,i)=>`<svg viewBox="0 0 ${e} ${o}" role="img" xmlns="http://www.w3.org/2000/svg">${i}</svg>`,$=e=>Math.round(e*10)/10,H=(e,o,{s:i=1,rot:l=0}={})=>`<g transform="translate(${e} ${o}) rotate(${l}) scale(${i})" fill="${c}" stroke="${r}" stroke-width="${$(1.75/i)}" stroke-linejoin="round">
    <rect x="-152" y="-18" width="27" height="36" rx="5"/>
    <path d="M-40 -58 A92 58 0 0 0 -40 58 L28 34 L28 -34 Z"/>
    <path d="M-104 -40 A92 58 0 0 0 -104 40" fill="none" stroke-width="${$(1/i)}" opacity=".55"/>
    <rect x="34" y="-50" width="6" height="16"/><rect x="50" y="-50" width="6" height="16"/>
    <rect x="34" y="34" width="6" height="16"/><rect x="50" y="34" width="6" height="16"/>
    <rect x="28" y="-36" width="34" height="72"/>
    <rect x="62" y="-27" width="108" height="54" rx="2"/>
    <line x1="104" y1="-27" x2="104" y2="27" stroke-width="${$(1/i)}" opacity=".55"/>
    <rect x="116" y="27" width="14" height="9" rx="2"/>
    <rect x="170" y="-36" width="7" height="72" rx="1.5"/>
  </g>`,F=(e,o,{s:i=1,rot:l=0,deg:h=""}={})=>`<g transform="translate(${e} ${o}) rotate(${l}) scale(${i})" fill="${c}" stroke="${r}" stroke-width="${$(1.75/i)}" stroke-linejoin="round">
    <rect x="-6" y="-35" width="12" height="7" rx="2"/>
    <path d="M-8 -28 L8 -28 Q15 -26 23 -6 L23 3 L-23 3 L-23 -6 Q-15 -26 -8 -28 Z"/>
    <rect x="-16" y="3" width="32" height="9"/>
    <rect x="-11" y="12" width="22" height="20"/>
    <rect x="-14" y="32" width="28" height="3"/>
  </g>${h?t(e,o-7,h,{anchor:"middle",size:13,fill:r}):""}`,U=(e,o,i=28)=>{const l=[[0,0],...[0,60,120,180,240,300].map(h=>[Math.cos(h*Math.PI/180)*i*.5,Math.sin(h*Math.PI/180)*i*.5])];return`<circle cx="${e}" cy="${o}" r="${i}" fill="${c}" ${f}/>
    <circle cx="${e}" cy="${o}" r="${$(i*.8)}" fill="${b}" stroke="${r}" stroke-width="1"/>
    ${l.map(([h,s])=>`<circle cx="${$(e+h)}" cy="${$(o+s)}" r="${$(i*.13)}" fill="${d}"/>`).join("")}`},ee=(e,o=46)=>{const i=o+28,l=i+44;return{in:[e-42,l+14],out:[e+42,l+14],markup:`<path d="M${e-36} ${l} L${e-36} ${i} M${e+36} ${l} L${e+36} ${i}" stroke="${r}" stroke-width="9" stroke-linecap="round"/>
      <path d="M${e-36} ${l} L${e-36} ${i} M${e+36} ${l} L${e+36} ${i}" stroke="${c}" stroke-width="5.5" stroke-linecap="round"/>
      ${U(e,i,28)}
      <circle cx="${e-36}" cy="${i}" r="5" fill="${b}" ${f}/><circle cx="${e+36}" cy="${i}" r="5" fill="${b}" ${f}/>
      <rect x="${e-42}" y="${l}" width="84" height="28" rx="4" fill="${c}" ${f}/>`}},te=([e,o])=>`<circle cx="${e}" cy="${o}" r="6" fill="${b}" ${f}/><circle cx="${e}" cy="${o}" r="2" fill="${r}"/>`,K=(e,o,i=100,l=72)=>{const s=(i-28)/5,n=[.55,.25,.7,.4,.8,.3];return`<rect x="${e}" y="${o}" width="${i}" height="${l}" rx="6" fill="${c}" ${f}/>
    <rect x="${e+10}" y="${o+8}" width="${i-20}" height="${$(l*.3)}" rx="2" fill="${b}" stroke="${r}" stroke-width="1"/>
    ${n.map((a,p)=>{const v=$(e+14+p*s),x=o+l*.48,m=o+l-9,u=$(m-(m-x)*a);return`<line x1="${v}" y1="${$(x)}" x2="${v}" y2="${m}" stroke="${b}" stroke-width="3" stroke-linecap="round"/><rect x="${v-5}" y="${u-3}" width="10" height="6" rx="1.5" fill="${d}" stroke="${r}" stroke-width="1"/>`}).join("")}`},ie=(e,o,i=56,l=64)=>`<rect x="${e}" y="${o}" width="${i}" height="${l}" rx="3" fill="${c}" ${f}/>
    ${[0,1,2,3,4].map(h=>{const s=o+6+h*((l-12)/5);return`<rect x="${e+6}" y="${$(s)}" width="${i-12}" height="${$((l-12)/5-3)}" rx="1.5" fill="${b}" stroke="${r}" stroke-width="1"/><circle cx="${e+i-12}" cy="${$(s+(l-12)/10-1.5)}" r="1.8" fill="${y}"/>`}).join("")}`,oe=(e,o,i=40)=>`<rect x="${e}" y="${o}" width="${i}" height="${i*1.25}" rx="5" fill="${c}" ${f}/>
    <rect x="${e+i*.31}" y="${o+i*.34}" width="${i*.1}" height="${i*.28}" rx="1" fill="${r}"/>
    <rect x="${e+i*.59}" y="${o+i*.34}" width="${i*.1}" height="${i*.28}" rx="1" fill="${r}"/>
    <path d="M${e+i*.43} ${o+i*.92} a${i*.07} ${i*.07} 0 0 1 ${i*.14} 0 v${i*.08} h${-i*.14} z" fill="${r}"/>`,X=(e,o,i=90)=>`<g transform="translate(${e} ${o}) rotate(${i-90})">
    <path d="M-17 -2 Q-17 -8 -10 -8 L10 -8 Q17 -8 17 -2 L17 2 Q17 7 11 7 L-11 7 Q-17 7 -17 2 Z" fill="${w}" stroke="${r}" stroke-width="1.25"/>
    <path d="M-3.5 7 L0 13 L3.5 7 Z" fill="${r}"/>
    <circle cy="1" r="7.5" fill="${w}" stroke="${r}" stroke-width="1.25"/>
  </g>`,B=([e,o],[i,l],h,s=I,n=1.5)=>{const a=Math.hypot(i-e,l-o),p=(a-h)/a;return`<line x1="${e}" y1="${o}" x2="${$(e+(i-e)*p)}" y2="${$(o+(l-o)*p)}" stroke="${s}" stroke-width="${n}"/>`},Y=([e,o],[i,l])=>Math.atan2(l-o,i-e)*180/Math.PI-90,Q=(e,o,i,l,h,s=4)=>`<line x1="${e}" y1="${i}" x2="${o}" y2="${i}" stroke="${l}" stroke-width="${s}" stroke-linecap="round"/>${h?t((e+o)/2,i-10,h,{anchor:"middle",size:13,fill:l,weight:600}):""}`,_=`
    ${t(20,22,"Halogen (conventional)",{fill:y,weight:700,size:15})}
    ${K(20,40,92,50)}
    ${Q(116,196,65,w,"DMX")}
    ${ie(200,34,54,62)}
    ${Q(258,404,65,y,"dimmed power")}
    ${H(450,65,{s:.27})}
    ${t(66,114,"console",{anchor:"middle",fill:r,weight:600})}
    ${t(227,114,"dimmer rack",{anchor:"middle",fill:r,weight:600})}
    ${t(452,114,"light",{anchor:"middle",fill:r,weight:600})}
    ${t(20,134,"ONE cable to the light: power that is already dimmed. Color is a gel.",{size:13})}
`,q=`
    <line x1="20" y1="146" x2="700" y2="146" stroke="${I}" stroke-dasharray="2 4"/>
    ${t(20,168,"LED",{fill:k,weight:700,size:15})}
    ${K(20,184,92,50)}
    ${Q(116,404,209,w,"DMX, straight to the light")}
    ${U(432,209,26)}
    ${Q(462,542,209,d,"",4)}
    ${oe(546,186,38)}
    ${t(66,258,"console",{anchor:"middle",fill:r,weight:600})}
    ${t(432,258,"LED light",{anchor:"middle",fill:r,weight:600})}
    ${t(565,258,"constant power",{anchor:"middle",fill:r,weight:600})}
    ${t(20,278,"TWO cables: power that never dims, and data. Level AND color come down the data.",{size:13})}
`;export const DIAGRAMS={"ers-cutaway":()=>{const h=Math.sqrt(7525),s=(x,m=125,u=h)=>[250+m*Math.cos(x*Math.PI/180),150-u*Math.sin(x*Math.PI/180)],n=(x,m)=>m*Math.sqrt(1-(-50/x)**2),a=n(125,h),p=n(138,h+13),v=[126,144,216,234].map(x=>{const[m,u]=s(x),R=150+80/(340-m)*(150-u);return`<polyline points="160,150 ${$(m)},${$(u)} 340,150 420,${$(R)} 548,${$(150+(R-150)*1.1)} 706,${$(150+(R-150)*2.15)}" fill="none" stroke="${y}" stroke-width="1.1" stroke-linejoin="round"/>`}).join("");return L(720,292,`
    <defs><linearGradient id="ersBeam" x1="0" x2="1"><stop offset="0" stop-color="${y}" stop-opacity=".45"/><stop offset="1" stop-color="${y}" stop-opacity="0"/></linearGradient></defs>
    <!-- the walls, cut through: housing, shutter section, lens barrel -->
    <path d="M200 ${$(150-p)} A138 ${$(h+13)} 0 0 0 200 ${$(150+p)} L316 200 L316 100 Z" fill="${c}" ${f}/>
    <rect x="324" y="80" width="5" height="20" fill="${c}" ${f}/><rect x="350" y="80" width="5" height="20" fill="${c}" ${f}/>
    <rect x="324" y="200" width="5" height="20" fill="${c}" ${f}/><rect x="350" y="200" width="5" height="20" fill="${c}" ${f}/>
    <rect x="316" y="98" width="48" height="104" fill="${c}" ${f}/>
    <rect x="364" y="106" width="176" height="88" rx="2" fill="${c}" ${f}/>
    <rect x="540" y="94" width="8" height="112" rx="1.5" fill="${c}" ${f}/>
    <rect x="482" y="194" width="16" height="10" rx="2" fill="${c}" ${f}/>
    <rect x="76" y="126" width="36" height="48" rx="6" fill="${c}" ${f}/>
    <!-- the hollow inside -->
    <path d="M200 ${$(150-a)} A125 ${$(h)} 0 0 0 200 ${$(150+a)} L316 180 L316 120 Z" fill="${Z}"/>
    <rect x="315" y="120" width="50" height="60" fill="${Z}"/>
    <rect x="363" y="114" width="178" height="72" fill="${Z}"/>
    <!-- light inside: reflector to the gate, the gate to the lenses -->
    <path d="M200 ${$(150-a)} A125 ${$(h)} 0 0 0 200 ${$(150+a)} L340 150 Z" fill="${y}" fill-opacity=".16"/>
    <path d="M340 150 L420 116 L541 115 L541 185 L420 184 Z" fill="${y}" fill-opacity=".16"/>
    <path d="M548 113 L712 70 L712 230 L548 187 Z" fill="url(#ersBeam)"/>
    <!-- shutter blades at the gate -->
    <rect x="337" y="120" width="5" height="18" fill="${r}"/><rect x="337" y="162" width="5" height="18" fill="${r}"/>
    <!-- the reflector: a mirror shaped like part of an egg -->
    <path d="M200 ${$(150-a)} A125 ${$(h)} 0 0 0 200 ${$(150+a)}" fill="none" stroke="${r}" stroke-width="3.5"/>
    <!-- the lamp: base through the back of the reflector, glass, filament -->
    <rect x="104" y="144" width="44" height="12" rx="2" fill="${b}" stroke="${r}" stroke-width="1.25"/>
    <ellipse cx="160" cy="150" rx="15" ry="10" fill="${y}" fill-opacity=".3" stroke="${y}" stroke-width="1.5"/>
    <path d="M151 150 l2 -4 l3 8 l3 -8 l3 8 l3 -8 l2 4" fill="none" stroke="${y}" stroke-width="1.5" stroke-linejoin="round"/>
    ${v}
    <!-- the two lenses -->
    <path d="M410 117 Q440 150 410 183 Z" fill="${k}" fill-opacity=".28" stroke="${k}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M462 117 Q492 150 462 183 Z" fill="${k}" fill-opacity=".28" stroke="${k}" stroke-width="1.5" stroke-linejoin="round"/>
    <!-- names, on leader lines -->
    ${M(s(140).map($),[88,60])}
    ${P(40,30,"reflector","bounces the light forward")}
    ${M([340,130],[340,60])}
    ${P(340,30,"the gate","shutters · gobo · iris go here","middle")}
    ${M([636,91],[636,60])}
    ${P(704,30,"beam","sharp edge, can carry a pattern","end")}
    ${M([160,162],[160,244])}
    ${P(160,262,"lamp","makes the light","middle")}
    ${M([418,172],[446,244])}${M([470,172],[446,244])}
    ${P(446,262,"lenses","slide to sharpen or soften","middle")}
  `)},"fresnel-lens":()=>{const l=g=>112-Math.sqrt(12544-g*g),h=l(80),s=5,n=(g,z,E=8)=>Array.from({length:E+1},(A,j)=>g+(z-g)*j/E),a=g=>{const z=n(80,-80,32).map(E=>`${$(g+s+h-l(E))},${$(112+E)}`);return`M${g} 32 L${g} 192 L${g+s} 192 L${z.join(" L")} L${g} 32 Z`},p=Array.from({length:6},(g,z)=>80*z/5),v=g=>{const z=A=>{const j=A>0?p.slice():p.slice().reverse(),G=[];if(A>0)for(let D=0;D<j.length-1;D++){const T=j[D],N=j[D+1];n(T,N,5).forEach(C=>G.push([g+s+(l(N)-l(C)),112+C])),G.push([g+s,112+N])}else for(let D=0;D<j.length-1;D++){const T=j[D],N=j[D+1];G.push([g+s,112-T]),n(T,N,5).forEach(C=>G.push([g+s+(l(T)-l(C)),112-C]))}return G},E=[...z(-1),...z(1)];return`M${g} 32 ${E.map(([A,j])=>`L${$(A)} ${$(j)}`).join(" ")} L${g} 192 Z`},x=(g,z,E)=>[-62,-32,0,32,62].map(A=>`<polyline points="${g},112 ${z},${112+A} ${$(E(A))},${112+A} ${z+150},${112+A}" fill="none" stroke="${y}" stroke-width="1.25" stroke-linejoin="round"/>`).join(""),m=180,u=528,R=g=>{const z=Math.abs(g),E=p.findIndex(j=>j>=z),A=p[Math.max(1,E)];return m+s+(l(A)-l(z))},W=g=>u+s+h-l(g),S=g=>`<circle cx="${g}" cy="112" r="7" fill="${y}" stroke="${r}" stroke-width="1"/>`;return L(720,262,`
    <line x1="360" y1="14" x2="360" y2="250" stroke="${I}" stroke-dasharray="2 4"/>
    ${x(80,m,R)}${S(80)}
    <path d="${v(m)}" fill="${k}" fill-opacity=".28" stroke="${k}" stroke-width="1.5" stroke-linejoin="round"/>
    ${x(428,u,W)}${S(428)}
    <path d="${a(u)}" fill="${k}" fill-opacity=".28" stroke="${k}" stroke-width="1.5" stroke-linejoin="round"/>
    ${t(80,140,"lamp",{anchor:"middle",size:13})}${t(428,140,"lamp",{anchor:"middle",size:13})}
    ${M([m+6,186],[m+6,210])}
    ${P(m+6,228,"Fresnel lens","the curve in thin steps","middle")}
    ${M([u+14,182],[u+14,210])}
    ${P(u+14,228,"Plain lens","same job, far more glass","middle")}
  `)},additive:()=>L(720,310,`
    <g style="isolation:isolate">
      <rect x="132" y="12" width="336" height="292" rx="12" fill="#0b0f0d"/>
      <circle cx="300" cy="120" r="95" fill="#ff2a2a" style="mix-blend-mode:screen"/>
      <circle cx="240" cy="200" r="95" fill="#1fd11f" style="mix-blend-mode:screen"/>
      <circle cx="360" cy="200" r="95" fill="#2a5cff" style="mix-blend-mode:screen"/>
    </g>
    ${t(300,60,"RED",{anchor:"middle",fill:"#fff",weight:700})}
    ${t(185,240,"GREEN",{anchor:"middle",fill:"#fff",weight:700})}
    ${t(420,240,"BLUE",{anchor:"middle",fill:"#fff",weight:700})}
    ${[[238,150,"yellow"],[362,150,"magenta"],[300,240,"cyan"],[300,182,"white"]].map(([e,o,i])=>`<rect x="${e-i.length*4.4-8}" y="${o-15}" width="${i.length*8.8+16}" height="21" rx="10" fill="#000" fill-opacity=".62"/>${t(e,o,i,{anchor:"middle",fill:"#fff",weight:700,size:13})}`).join("")}
    ${t(520,110,"Light ADDS.",{fill:r,size:16,weight:700})}
    ${t(520,134,"Red + green light = yellow.",{fill:d})}
    ${t(520,154,"All three = white.",{fill:d})}
    ${t(520,186,"This is how an LED light",{fill:d})}
    ${t(520,206,"and your screen make color.",{fill:d})}
  `),subtractive:()=>L(720,200,`
    <defs><linearGradient id="wb" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient></defs>
    <rect x="40" y="70" width="70" height="60" rx="6" fill="${c}" ${f}/>
    ${t(75,105,"lamp",{anchor:"middle",fill:r})}
    <path d="M110 80 L330 80 L330 120 L110 120 Z" fill="url(#wb)"/>
    ${t(220,65,"white light = every color at once",{anchor:"middle",size:13})}
    <rect x="330" y="55" width="10" height="90" fill="#2a5cff" fill-opacity=".8" stroke="${r}" stroke-width="1"/>
    ${t(335,172,"blue gel",{anchor:"middle",fill:r,weight:700})}
    <path d="M340 80 L640 70 L640 130 L340 120 Z" fill="#2a5cff" fill-opacity=".55"/>
    ${t(490,65,"only blue gets through",{anchor:"middle",size:13})}
    ${t(510,162,"the red and green become heat in the gel,",{anchor:"middle",size:13})}
    ${t(510,182,"so a deep gel can lose 80% of the light",{anchor:"middle",size:13})}
  `),mccandless:()=>{const e=[170,150],o=[70,250],i=[270,250],l=[446,66],h=[597,176];return L(720,290,`
    <!-- plan view -->
    ${t(170,24,"From above",{anchor:"middle",fill:r,weight:700})}
    ${B(o,e,18,y,2)}${B(i,e,18,k,2)}
    <path d="M170 150 L170 232" stroke="${I}" stroke-dasharray="4 3"/>
    <path d="M170 210 A60 60 0 0 1 128 192" fill="none" stroke="${d}"/>
    ${t(146,230,"45°",{anchor:"middle",size:13,fill:d})}
    ${F(...o,{s:.42,rot:Y(o,e)})}${F(...i,{s:.42,rot:Y(i,e)})}
    ${X(...e,90)}
    ${t(194,138,"actor",{size:13})}
    ${t(48,236,"warm",{anchor:"end",size:14,fill:y,weight:600})}
    ${t(292,236,"cool",{size:14,fill:k,weight:600})}
    ${t(170,58,"two lights, 90° apart,",{anchor:"middle",size:13})}
    ${t(170,76,"each 45° off the nose",{anchor:"middle",size:13})}
    <!-- elevation -->
    ${t(520,24,"From the side",{anchor:"middle",fill:r,weight:700})}
    <line x1="400" y1="240" x2="660" y2="240" stroke="${I}" stroke-width="1.5"/>
    ${B(l,h,8,y,2)}
    <path d="M446 66 L566 66" stroke="${I}" stroke-dasharray="4 3"/>
    <path d="M506 66 A60 60 0 0 1 494 102" fill="none" stroke="${d}"/>
    ${t(512,98,"45° down",{size:13,fill:d})}
    ${H(...l,{s:.2,rot:Math.atan2(h[1]-l[1],h[0]-l[0])*180/Math.PI})}
    <rect x="589" y="190" width="16" height="50" rx="6" fill="${w}" stroke="${r}" stroke-width="1.25"/>
    <circle cx="597" cy="178" r="9" fill="${c}" stroke="${r}" stroke-width="1.25"/>
    ${t(530,264,"steep enough to stay off the back wall,",{anchor:"middle",size:13})}
    ${t(530,282,"shallow enough to reach the eyes",{anchor:"middle",size:13})}
  `)},directions:()=>L(720,330,`
    <circle cx="360" cy="150" r="30" fill="none" stroke="${k}" stroke-dasharray="3 3"/>
    ${[[360,232,"FRONT","flat, bright, safe"],[230,240,"FRONT 45°","the everyday choice"],[490,240,"FRONT 45°",""],[150,150,"SIDE","sculpts the body"],[570,150,"SIDE","dance loves it"],[230,64,"HIGH BACK","rim of light on hair"],[490,64,"HIGH BACK","lifts the actor off the set"],[360,44,"BACK",""]].map(([e,o,i,l])=>`
      ${B([e,o],[360,150],34,I,1.5)}
      ${F(e,o,{s:.36,rot:Y([e,o],[360,150])})}
      ${t(e,o+(o>150?30:-18),i,{anchor:"middle",size:14,fill:r,weight:600})}
      ${l?t(e,o+(o>150?48:-36),l,{anchor:"middle",size:13}):""}
    `).join("")}
    ${X(360,150,90)}
    ${t(360,308,"▼ AUDIENCE ▼",{anchor:"middle",size:13,fill:d,weight:700})}
    ${t(20,324,"the actor (green), facing you",{size:13,fill:w})}
    ${t(700,324,"dotted ring = TOP light, straight down",{anchor:"end",size:13,fill:k})}
  `),"dmx-chain":()=>{const e=[250,410,570].map(s=>ee(s,46)),o=[124,132],i=[o,...e.flatMap(s=>[s.in,s.out])],l=[];for(let s=0;s<i.length-1;s+=2)l.push(`<line x1="${i[s][0]}" y1="${i[s][1]}" x2="${i[s+1][0]}" y2="${i[s+1][1]}" stroke="${w}" stroke-width="4" stroke-linecap="round"/>`);const h=e[2].out;return L(720,226,`
    ${t(360,24,"One cable: out of the console, then in and out of each light, in a line",{anchor:"middle",size:14})}
    ${l.join("")}
    ${K(20,84,104,70)}
    ${e.map(s=>s.markup).join("")}
    ${[o,...e.flatMap(s=>[s.in,s.out])].map(te).join("")}
    <rect x="${h[0]+4}" y="${h[1]-8}" width="22" height="16" rx="3" fill="${O}" stroke="${r}" stroke-width="1.25"/>
    ${t(o[0],172,"OUT",{anchor:"middle",size:13})}
    ${e.map(s=>`${t(s.in[0],172,"IN",{anchor:"middle",size:13})}${t(s.out[0],172,"OUT",{anchor:"middle",size:13})}`).join("")}
    ${t(72,196,"console",{anchor:"middle",fill:r,weight:600,size:15})}
    ${[1,15,29].map((s,n)=>`${t(e[n].in[0]+42,196,"light",{anchor:"middle",fill:r,weight:600,size:15})}`).join("")}
    ${[1,15,29].map((s,n)=>t(e[n].in[0]+42,214,`address ${s}`,{anchor:"middle",size:13,fill:w,weight:600})).join("")}
    ${M([h[0]+18,h[1]-8],[h[0]+18,96])}
    ${P(706,70,"terminator","ends the line","end")}
  `)},"signal-path":()=>L(720,286,`${_}${q}`),"signal-path-halogen":()=>L(720,142,_),"signal-path-led":()=>L(720,142,`<g transform="translate(0 -144)">${q}</g>`),"color-temp":()=>L(720,130,`
    <defs><linearGradient id="ct" x1="0" x2="1"><stop offset="0" stop-color="#ff9a3c"/><stop offset=".35" stop-color="#ffd9a0"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#bcd6ff"/></linearGradient></defs>
    <rect x="30" y="40" width="660" height="28" rx="6" fill="url(#ct)" stroke="${I}"/>
    ${[[30,"1,900 K","candle"],[150,"2,700 K","tungsten lamp"],[270,"3,200 K","stage halogen"],[430,"5,600 K","daylight"],[590,"6,500 K","overcast sky"]].map(([e,o,i])=>`
      <line x1="${e+2}" y1="68" x2="${e+2}" y2="80" stroke="${d}"/>
      ${t(e+2,96,o,{anchor:e<60?"start":"middle",size:14,fill:r,weight:600})}
      ${t(e+2,114,i,{anchor:e<60?"start":"middle",size:13})}
    `).join("")}
    ${t(30,28,"warmer",{size:13})}${t(690,28,"cooler",{anchor:"end",size:13})}
    ${t(360,28,'The color of "white", in kelvin',{anchor:"middle",size:13})}
  `),"cue-timeline":()=>L(720,170,`
    <line x1="30" y1="110" x2="690" y2="110" stroke="${I}" stroke-width="1.5"/>
    ${[[60,"Cue 1","house to half","5 s"],[230,"Cue 2","house out","3 s"],[400,"Cue 3","stage up","2 s"],[570,"Cue 4","warm to cool","8 s"]].map(([e,o,i,l])=>`
      <path d="M${e+12} 110 L${e+120} 110" stroke="${y}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <circle cx="${e}" cy="110" r="9" fill="${w}" stroke="${r}" stroke-width="1.25"/>
      ${t(e,40,o,{anchor:"middle",fill:r,weight:700})}
      ${t(e,60,i,{anchor:"middle",size:13,fill:d})}
      ${t(e,145,"GO",{anchor:"middle",size:13,fill:w,weight:700})}
      ${t(e+66,96,`fade ${l}`,{anchor:"middle",size:13,fill:y})}
    `).join("")}
    ${t(360,18,"A cue is a LOOK plus the TIME it takes to get there. GO starts the fade.",{anchor:"middle",size:14,fill:d})}
  `),positions:()=>L(720,300,`
    <rect x="160" y="40" width="400" height="150" fill="none" stroke="${r}" stroke-width="2"/>
    ${t(360,30,"upstage · cyc / back wall",{anchor:"middle",size:13})}
    <line x1="160" y1="190" x2="560" y2="190" stroke="${w}" stroke-width="3"/>
    ${t(360,210,"plaster line (at the proscenium wall)",{anchor:"middle",size:13,fill:w})}
    ${[[66,"3rd electric"],[111,"2nd electric"],[156,"1st electric"]].map(([e,o])=>`
      <line x1="175" y1="${e}" x2="545" y2="${e}" stroke="${y}" stroke-width="2.5"/>
      ${[200,260,320,380,440,500].map(i=>F(i,e+8,{s:.24})).join("")}
      ${t(568,e+5,o,{size:13,fill:y,weight:600})}
    `).join("")}
    <line x1="175" y1="56" x2="175" y2="180" stroke="${k}" stroke-width="2.5"/><line x1="545" y1="56" x2="545" y2="180" stroke="${k}" stroke-width="2.5"/>
    ${t(152,184,"boom",{anchor:"end",size:13,fill:k,weight:600})}${t(568,184,"boom",{size:13,fill:k,weight:600})}
    <path d="M120 230 Q360 300 600 230" fill="none" stroke="${k}" stroke-width="2.5"/>
    ${[160,260,360,460,560].map(e=>F(e,(e===360?265:e===160||e===560?236:253)-8,{s:.24,rot:180})).join("")}
    ${t(360,292,"front of house (FOH): the beam, the balcony rail, the catwalk",{anchor:"middle",size:13,fill:k})}
    ${t(360,97,"the stage",{anchor:"middle",size:14,fill:d})}
    ${t(70,112,"stage",{anchor:"middle",size:13})}${t(70,130,"RIGHT",{anchor:"middle",size:13,weight:700})}${t(70,148,"(actor’s right)",{anchor:"middle",size:13})}
    ${t(680,112,"stage",{anchor:"middle",size:13})}${t(680,130,"LEFT",{anchor:"middle",size:13,weight:700})}
  `),"plot-symbols":()=>{const l=(n,a)=>`<g transform="translate(${n} ${a})" fill="${c}" ${f}>
        <rect x="-17" y="-34" width="34" height="46" rx="7"/>
        <rect x="-20" y="12" width="40" height="8" rx="2"/>
        <path d="M-12 16 L12 16" fill="none" stroke-width="1.1"/>
        <path d="M-15 24 Q0 31 15 24" fill="none" stroke-width="1.4"/>
      </g>`,h=(n,a)=>`<g transform="translate(${n} ${a})" fill="${c}" ${f}>
        <path d="M-12 -34 Q0 -40 12 -34 L19 12 L-19 12 Z"/>
        <rect x="-21" y="12" width="42" height="9" rx="3"/>
      </g>`,s=[[120,n=>F(n,104,{deg:"36°"}),"Ellipsoidal 36°",1,1,"R02",27],[280,n=>F(n,104,{deg:"26°"}),"Ellipsoidal 26°",2,2,"R33",27],[440,n=>l(n,104),"Fresnel",3,7,"R60",-6],[600,n=>h(n,104),"PAR",4,12,"R80",-6]];return L(720,300,`
    <line x1="40" y1="62" x2="680" y2="62" stroke="${r}" stroke-width="3" stroke-linecap="round"/>
    ${t(40,48,"1st Electric",{size:14,fill:r,weight:600})}
    ${t(680,48,"the pipe, seen from above",{size:13,anchor:"end"})}
    ${s.map(([n,a,p,v,x,m,u])=>`
      ${a(n)}
      ${t(n,104+u,String(v),{anchor:"middle",size:13,fill:r,weight:600})}
      ${t(n+30,150,m,{anchor:"start",size:13,fill:r})}
      <line x1="${n}" y1="142" x2="${n}" y2="161" stroke="${d}" stroke-width="1" stroke-dasharray="2 3"/>
      <circle cx="${n}" cy="176" r="14" fill="none" stroke="${w}" stroke-width="1.75"/>
      ${t(n,181,String(x),{anchor:"middle",size:14,fill:w,weight:700})}
      ${t(n,216,p,{anchor:"middle",size:14,fill:r,weight:600})}
    `).join("")}
    ${t(360,246,"Each light points downstage, toward the audience. Inside it: its unit number on the pipe.",{anchor:"middle",size:13})}
    ${t(360,266,"In the circle: its CHANNEL, the number you type at the board. By the lens: its gel.",{anchor:"middle",size:13})}
    ${t(360,286,"Address and focus go on the hang sheet, by the same channel.",{anchor:"middle",size:13})}
  `)},"hang-anatomy":()=>{const e=[300,66],o=16,i=[-.97,-.243],l=[.243,-.97],h=150,s=[e[0]+i[0]*h,e[1]+i[1]*h],n=(p,v)=>`${$(p[0]+l[0]*v)} ${$(p[1]+l[1]*v)}`,a=[300,214];return L(600,306,`
    <!-- the pipe -->
    <path d="M${n(e,o)} L${n(s,o)} L${n(s,-o)} L${n(e,-o)} Z" fill="${c}" ${f}/>
    <ellipse cx="${$(s[0])}" cy="${$(s[1])}" rx="5" ry="${o}" transform="rotate(${$(Math.atan2(i[1],i[0])*180/Math.PI+180)} ${$(s[0])} ${$(s[1])})" fill="${b}" stroke="${r}" stroke-width="1.25"/>
    <circle cx="${e[0]}" cy="${e[1]}" r="${o}" fill="${c}" ${f}/>
    <circle cx="${e[0]}" cy="${e[1]}" r="${o-4}" fill="${b}" stroke="${r}" stroke-width="1"/>
    <!-- the light, hung on its yoke, tipped down toward the stage -->
    ${H(a[0],a[1],{s:.86,rot:12})}
    <!-- the yoke: flat steel from the clamp down to the light's side -->
    <rect x="290" y="118" width="20" height="7" fill="${c}" ${f}/>
    <path d="M291 125 L309 125 L309 ${a[1]} A9 9 0 0 1 291 ${a[1]} Z" fill="${c}" ${f}/>
    <circle cx="${a[0]}" cy="${a[1]}" r="9" fill="${b}" ${f}/>
    <path d="M${a[0]} ${a[1]} L${a[0]-4} ${a[1]+22}" stroke="${r}" stroke-width="5" stroke-linecap="round"/>
    <path d="M${a[0]} ${a[1]} L${a[0]-4} ${a[1]+22}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>
    <!-- the C-clamp: jaw over the pipe, bolt pinning it from below, stem through the yoke -->
    <path d="M280 37 L318 37 Q325 37 325 44 L325 54 L314 54 L314 49 L285 49 L285 88 L303 88 L318 75 L333 91 L318 104 L308 104 L308 118 L292 118 L292 104 L280 104 Q272 104 272 96 L272 45 Q272 37 280 37 Z" fill="${c}" ${f}/>
    <line x1="309" y1="77" x2="337" y2="105" stroke="${r}" stroke-width="7" stroke-linecap="round"/>
    <line x1="309" y1="77" x2="337" y2="105" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
    <rect x="-7" y="-6" width="14" height="12" rx="1.5" transform="translate(340 108) rotate(45)" fill="${b}" ${f}/>
    <rect x="293" y="125" width="14" height="6" rx="1" fill="${b}" stroke="${r}" stroke-width="1.25"/>
    <!-- the safety cable: a loop around the pipe and through the yoke, clipped -->
    <path d="M258 96 L258 62 Q258 30 290 30 L314 30 Q346 30 346 62 L346 104 Q346 136 314 136 L290 136 Q258 136 258 120" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/>
    <rect x="251" y="94" width="14" height="28" rx="7" fill="none" stroke="${O}" stroke-width="2.5"/>
    <line x1="263" y1="100" x2="263" y2="116" stroke="${O}" stroke-width="1.5"/>
    <!-- names, on leader lines -->
    ${M([196,40],[136,40])}
    ${t(128,45,"Pipe",{anchor:"end",size:17,fill:r,weight:700})}
    ${M([300,170],[136,170])}
    ${t(128,175,"Yoke",{anchor:"end",size:17,fill:r,weight:700})}
    ${M([214,214],[136,250])}
    ${t(128,255,"Light",{anchor:"end",size:17,fill:r,weight:700})}
    ${M([320,40],[372,30],[384,30])}
    ${t(392,35,"C-clamp",{size:17,fill:y,weight:700})}
    ${t(392,55,"its bolt grips the pipe",{size:14,fill:d})}
    ${M([346,112],[384,112])}
    ${t(392,117,"Safety cable",{size:17,fill:O,weight:700})}
    ${t(392,137,"around the pipe,",{size:14,fill:d})}
    ${t(392,155,"through the yoke",{size:14,fill:d})}
  `)},timeline:()=>L(720,120,`
    <line x1="30" y1="70" x2="690" y2="70" stroke="${I}" stroke-width="2"/>
    ${[[60,"Read + design","weeks out",w],[200,"Plot + paperwork","weeks out",w],[340,"Load-in","hang, cable",k],[460,"Focus","aim lights",k],[570,"Tech","rehearsals",y],[670,"Run","GO",O]].map(([e,o,i,l])=>`
      <circle cx="${e}" cy="70" r="9" fill="${l}" stroke="${r}" stroke-width="1.25"/>
      ${t(e,42,o,{anchor:"middle",fill:r,weight:700,size:14})}
      ${t(e,100,i,{anchor:"middle",size:13})}
    `).join("")}
  `),tracking:()=>L(720,262,`
    ${t(20,24,"CUE-ONLY: every cue stores every light",{fill:r,weight:700,size:14})}
    ${t(20,140,"TRACKING: a cue stores only what changed",{fill:r,weight:700,size:14})}
    ${[0,1].map(e=>[1,2,3].map((o,i)=>{const l=40+i*220,h=e===0?36:152,s=e===0?["front 70","back 40","special 0"]:i===0?["front 70","back 40","special 0"]:i===1?["special 50"]:["front 30"],n=e===0?[]:i===1?["front 70","back 40"]:["back 40","special 50"];return`
      <rect x="${l}" y="${h}" width="196" height="78" rx="6" fill="${c}" stroke="${I}" stroke-width="1.25"/>
      ${t(l+10,h+19,`Cue ${o}`,{fill:w,weight:700,size:13})}
      ${s.map((a,p)=>t(l+10,h+37+p*16,a,{fill:r,size:13})).join("")}
      ${n.map((a,p)=>t(l+100,h+37+p*16,`${a} ↤`,{fill:d,size:13})).join("")}
    `}).join("")).join("")}
    ${t(360,254,"Gray with an arrow = carried from the cue before. Change the special in cue 2 and cue 3 changes too.",{anchor:"middle",size:13,fill:d})}
  `),"brightness-curve":()=>L(720,222,`
    <rect x="60" y="20" width="185" height="160" fill="${O}" fill-opacity=".07"/>
    <line x1="60" y1="180" x2="680" y2="180" stroke="${d}" stroke-width="1.25"/><line x1="60" y1="20" x2="60" y2="180" stroke="${d}" stroke-width="1.25"/>
    ${t(370,212,"fader / DMX level →",{anchor:"middle",size:13})}
    ${t(30,104,"looks",{anchor:"middle",size:13})}
    <path d="M60 180 L680 20" stroke="${d}" stroke-dasharray="4 3"/>
    <path d="M60 180 L60.7 170.5 L62.8 163.1 L66.2 156.3 L71.0 150.0 L75.5 145.4 L77.2 143.8 L84.8 137.9 L91.0 133.8 L93.8 132.2 L104.1 126.6 L106.5 125.4 L115.8 121.1 L122.0 118.5 L128.9 115.7 L137.5 112.5 L143.4 110.4 L153.0 107.2 L159.2 105.2 L168.5 102.4 L176.4 100.1 L184.0 98.0 L195.0 95.0 L199.5 93.8 L215.0 90.0 L230.5 86.4 L236.4 85.0 L246.0 82.9 L259.1 80.1 L261.5 79.6 L277.0 76.5 L283.2 75.3 L292.5 73.5 L308.0 70.6 L308.7 70.5 L323.5 67.8 L335.6 65.7 L339.0 65.1 L354.5 62.5 L363.8 61.0 L370.0 60.0 L385.5 57.5 L393.4 56.3 L401.0 55.2 L416.5 52.8 L424.4 51.7 L432.0 50.6 L447.5 48.4 L456.8 47.1 L463.0 46.2 L478.5 44.1 L490.6 42.5 L494.0 42.0 L509.5 40.0 L525.0 38.0 L525.7 37.9 L540.5 36.1 L556.0 34.2 L562.2 33.4 L571.5 32.3 L587.0 30.4 L600.1 28.9 L602.5 28.6 L618.0 26.8 L633.5 25.1 L639.4 24.4 L649.0 23.4 L664.5 21.7 L680.0 20.0" fill="none" stroke="${y}" stroke-width="3"/>
    ${t(262,40,"what the eye sees",{fill:y,weight:700,size:14})}
    ${t(520,132,"what the number says",{size:13})}
    <line x1="370" y1="180" x2="370" y2="60" stroke="${w}" stroke-dasharray="3 3"/><circle cx="370" cy="60" r="4" fill="${w}"/>
    ${t(370,196,"50%",{anchor:"middle",fill:w,weight:700,size:13})}
    ${t(378,78,"≈ 75% bright",{fill:w,size:13})}
    ${t(152,40,"the bottom third:",{anchor:"middle",size:13,fill:O})}
    ${t(152,58,"where fades happen",{anchor:"middle",size:13,fill:O})}
  `)};export default DIAGRAMS;
