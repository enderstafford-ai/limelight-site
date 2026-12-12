(function(){var l="LIMELIGHT_ADMIN_OPEN",c=document.getElementById("gate"),m=document.getElementById("desk");function u(){c.hidden=!0,m.hidden=!1}document.getElementById("signOut").addEventListener("click",function(){try{sessionStorage.removeItem(l)}catch{}m.hidden=!0,c.hidden=!1,document.getElementById("pw").value="",document.getElementById("err").textContent="",window.scrollTo(0,0)});try{sessionStorage.getItem(l)==="1"&&u()}catch{}document.getElementById("gateForm").addEventListener("submit",function(e){e.preventDefault();var t=document.getElementById("pw").value.trim().toLowerCase();if(t==="admin"){try{sessionStorage.setItem(l,"1")}catch{}u()}else document.getElementById("err").textContent="Not that one."});var n="https://limelight.show",g=[{t:"Thanks for the bug report",w:"Someone reports something broken.",k:"bug glitch broken error problem report",b:`Hi [name],

Thank you for writing in, and for the detail. That is exactly what we needed. I can see what you mean and I am working on it now. I will write back as soon as the fix is on the site.

If you have a minute: which browser and computer were you on (for example Chrome on a Chromebook)? A screenshot helps too.

Thanks again,
Limelight`},{t:"Your bug is fixed",w:"Follow-up once the fix is live.",k:"fixed bug done update",b:`Hi [name],

Good news: the problem you reported ([what it was]) is fixed and live on `+n+`/lab now. If the page still acts the old way, reload it once (Ctrl+Shift+R on Windows or a Chromebook, Cmd+Shift+R on a Mac).

Thank you for reporting it. It makes Limelight better for everyone who uses it.

Limelight`},{t:"How do I save my work?",w:"A student lost a show or asks about saving.",k:"save lost work file code json",b:`Hi [name],

Limelight has no accounts, so your work is saved where you put it. In the Lab, press Save (top bar) and pick one:

- Show file (.json): a file on your computer. Open it again with File > Open.
- Text file with a code (.txt): a small file holding a setup code. Open it the same way.
- Copy setup code: copies the whole show as text. Paste it somewhere safe (a doc, a note, an email to yourself), then bring it back with File > Open > paste the code.

After the first save, Save keeps writing to that same file without asking. Please save before closing the tab: if a show was never saved, there is no copy of it on our side to send you.

Limelight`},{t:"Is it free?",w:"Cost, accounts, ads.",k:"free cost price pay money ads account",b:`Hi [name],

Yes. Limelight is free to use: no account, no trial, no card, no ads. It runs in the browser at `+n+"/lab, and the course is at "+n+`/learn.

Limelight`},{t:"Chromebook: the stage is blank",w:"The 3D stage does not show on a school computer.",k:"chromebook blank black stage webgl graphics school it",b:`Hi [name],

That almost always means the browser has its 3D graphics (WebGL) switched off, which some school computers do. Two things to try:

1. In Chrome, open chrome://settings/system and turn on "Use graphics acceleration when available", then restart Chrome.
2. If that switch is locked, your school's IT team can turn on WebGL and hardware acceleration for Chrome. You can forward them this sentence: "Please turn on WebGL and hardware (graphics) acceleration in Chrome on this Chromebook."

Limelight shows a help screen with these same steps (and Copy buttons) when it can't draw the stage.

Limelight`},{t:"Phone or iPad?",w:"Someone tries it on a phone or tablet.",k:"phone iphone android ipad tablet mobile",b:`Hi [name],

On a phone, Limelight opens a demo: the 3D stage, a fader, the colors and the cue buttons, so you can show someone what it is. The full lighting console needs a bigger screen: a computer works best, and a tablet works too, with a few rough edges (hover help needs a mouse).

Limelight`},{t:"How many lights?",w:"Asks about the 32-light limit.",k:"lights limit 32 how many rig big",b:`Hi [name],

The website version holds up to 32 lights in a show. That keeps it smooth on school computers. That is plenty for a class plot.

Limelight`},{t:"Teacher: using it with a class",w:"A teacher wants to use it with students.",k:"teacher class students course assign school",b:`Hi [name],

Thank you, and welcome! The quickest way in:

- The tool: `+n+`/lab (nothing to install, no student accounts).
- The course: `+n+`/learn, a free 24-lesson course with the real tool inside every practice screen.
- For teachers: `+n+`/learn/teacher. Make a class code on the Assign tab and hand it out; students show you their progress page or hand in a progress code, and you can check a code there too.
- A one-page overview to share: `+n+`/for-teachers

Thirty students can each work at the same time in their own tab. If anything gets in your way, write back and tell me what happened.

Limelight`},{t:"Checking a progress code or certificate",w:"A teacher asks how to check student work.",k:"progress code certificate verify check grade",b:`Hi [name],

Open `+n+`/learn/verify and paste the student's progress code. It shows what they have finished, their check questions and their exam, as of when they made the code. A certificate can be checked the same way from the code printed on it.

Limelight`},{t:"Does it work with our board?",w:"ETC Eos, real consoles.",k:"eos etc ion element board console usitt ascii export",b:`Hi [name],

Limelight's command line works like an ETC Eos family board (Ion, Element, Eos): channel numbers, At, Thru, Full, Out, Record, GO and BACK. It does not connect to a real console from the website.

Limelight`},{t:"Is there a desktop app?",w:"Asks for a download / more lights / offline.",k:"desktop app download offline mac windows install",b:`Hi [name],

Not yet for the public. A desktop version is in the works (more lights, and it saves your work as you go). For now everything runs in the browser at `+n+`/lab. I will note that you asked, so you hear when it is ready.

Limelight`},{t:"Thanks for the idea",w:"A feature request.",k:"idea feature request suggestion wish add",b:`Hi [name],

Thank you, that is a good idea, and I have added it to the list. I can't promise when (or exactly how) it will happen, but ideas from people who actually use Limelight are the ones that shape it. If you think of anything else, keep them coming.

Limelight`},{t:"What do you collect? (privacy)",w:"A parent, teacher or IT asks about data.",k:"privacy data collect student coppa ferpa parent it safe",b:`Hi [name],

There are no accounts and nothing personal is required. Shows stay with the person who saves them. The full, plain-language details (including the visit counter and what a feedback message contains) are here: `+n+`/legal/#privacy

The terms of use are here: `+n+`/legal/#terms

Limelight`},{t:"Something went wrong (send details)",w:'The "Something went wrong" box or a crash.',k:"something went wrong crash error box freeze",b:`Hi [name],

Sorry about that. If the "Something went wrong" box comes up again, its Send report button sends us exactly what broke (nothing personal), which is the fastest way to a fix. If it happened while opening a saved show, could you attach the file (or paste the setup code) so I can open it here?

Limelight`},{t:"Press / feature it",w:"Press, a blog, a newsletter.",k:"press article blog newsletter feature interview",b:`Hi [name],

Thank you for asking! In one line: Limelight is a free stage-lighting console and 3D stage in the browser, with a free course, built for school theater programs. Links: `+n+" (home), "+n+"/lab (the tool), "+n+"/learn (the course), "+n+`/for-teachers. Happy to answer questions here by email.

Limelight`},{t:"Can't open my file",w:"A saved show won't open.",k:"open file wont load broken json txt code",b:`Hi [name],

Sorry! In the Lab, use File > Open and either choose the .json / .txt file or paste the setup code. If it still won't open, please reply with the file attached (or the code pasted in) and I will look at it and send it back fixed if I can.

Limelight`}],f=[["Public pages",[["/","Home page"],["/lab","The Lab (the tool). Phones get the demo."],["/learn","Limelight Learn, the lighting course"],["/learn/<lesson>/<screen>","A lesson screen, e.g. /learn/color/2. Lessons: start, the-3d-view, who-does-what, what-light-does, the-eye, angle, color, the-instrument, hanging, electricity, power-and-data, cables, troubleshooting, the-board, cues, board-deeper, playbacks, stage-management, followspot, design, looks, gobos-and-movers, musicals-and-dance, sound-and-video"],["/learn/teacher","Teacher page: class codes (Assign tab), notes"],["/learn/verify","Check a progress code or certificate"],["/learn/certificate","The certificate"],["/learn/glossary","Glossary"],["/learn/progress","A student's progress page"],["/for-teachers","One-page overview for teachers"],["/contact","Contact form (support@ in its metadata)"],["/legal","Terms, privacy and credits, one page (PDF: /legal/Limelight-Legal.pdf)"],["/acma/","ACMA Sets (3D sets, sizes, downloads)"],["/THIRD-PARTY-NOTICES.txt","Credits for outside code, fonts and data"],["/llms.txt","Facts for AI answer engines"],["/sitemap.xml","Sitemap"],["/robots.txt","Robots rules"]]],["Hidden (work, not advertised)",[["/learnsound12345678",'The sound course ("EQ and the Sound Board"), not linked anywhere'],["/sound","The Sound tool (QLab-style cue list). Not linked anywhere and not maintained; a notice says so and offers Go home / Sound / Lab. /soundlab12345678 forwards here."],["/learn?test=finished","A test student who finished the course (+ finished-safety)"],["/lab?viewer=1","The Lab as the phone demo, on a computer"],["/lab?test=nowebgl",`Shows the Chromebook "can't draw the stage" help screen`],["/admin","This page (password: admin, not real security)"]]],["Old addresses that still work (they forward)",[["/teach","→ /learn/teacher"],["/learn12345678, /mix, /mix12345678","→ /learn"],["/learn/sound12345678","→ /learnsound12345678"],["/soundlab12345678, /sound12345678, /sound/index.html","→ /sound (the Sound tool)"],["/motion, /science-motion-test","→ / (Motion is offline)"],["/intro","→ /"],["/universe/...","→ /lab"],["/ACMATheatreCompany (and spellings)","→ /acma/"],["lightlab-app.vercel.app, lightlab-wheat.vercel.app","→ limelight.show, keeping the path (never delete these)"]]],["Email addresses",[["support@limelight.show","Anything (public)"],["hello@ (kept, unused)","Nothing goes to or from it (owner, 11-15)"]]]],p=document.getElementById("replies");function b(e){var t=document.createElement("div");t.className="ad_card",t.dataset.k=(e.t+" "+e.w+" "+e.k).toLowerCase();var o=document.createElement("h3");o.textContent=e.t;var a=document.createElement("p");a.className="ad_when",a.textContent=e.w;var h=document.createElement("pre");h.textContent=e.b;var i=document.createElement("div");i.className="ad_row";var s=document.createElement("button");s.className="ll-btn",s.type="button",s.textContent="Copy";var r=document.createElement("span");return r.className="ad_done",s.addEventListener("click",function(){var d=function(){r.textContent="Copied",setTimeout(function(){r.textContent=""},1600)};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.b).then(d,function(){w(e.b),d()}):(w(e.b),d())}),i.append(s,r),t.append(o,a,h,i),t}function w(e){var t=document.createElement("textarea");t.value=e,document.body.appendChild(t),t.select();try{document.execCommand("copy")}catch{}t.remove()}g.forEach(function(e){p.appendChild(b(e))}),document.getElementById("find").addEventListener("input",function(e){var t=e.target.value.trim().toLowerCase();p.querySelectorAll(".ad_card").forEach(function(o){o.hidden=t&&o.dataset.k.indexOf(t)===-1})});var y=document.getElementById("urls");f.forEach(function(e){var t=document.createElement("p");t.className="ad_group",t.textContent=e[0];var o=document.createElement("table");o.className="ad_urls",e[1].forEach(function(a){var h=document.createElement("tr"),i=document.createElement("td");if(/^\//.test(a[0])&&a[0].indexOf("<")===-1&&a[0].indexOf(",")===-1){var s=document.createElement("a");s.href=a[0],s.textContent="limelight.show"+a[0],i.appendChild(s)}else i.textContent=a[0];var r=document.createElement("td");r.textContent=a[1],h.append(i,r),o.appendChild(h)}),y.append(t,o)}),document.querySelectorAll(".ad_tabs button").forEach(function(e){e.addEventListener("click",function(){document.querySelectorAll(".ad_tabs button").forEach(function(t){t.classList.toggle("is-on",t===e)}),document.getElementById("tab-replies").hidden=e.dataset.tab!=="replies",document.getElementById("tab-urls").hidden=e.dataset.tab!=="urls"})})})();
