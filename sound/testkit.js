/*
 * LIMELIGHT SOUND: the test show for the waveform zoom (owner 2026-10-16:
 * "make sure that there are sound files for me to use to test those
 * features ... every task has its link of its own that opens the exact
 * thing I need").
 *
 * /sound?test=zoom opens it; &cue=N also selects cue N on the Time & Loops
 * tab, so each step of a checklist can be its own link. Like the demo, the
 * sounds are made from math here (nothing to download, nothing
 * copyrighted), and each one is built to show one thing:
 *
 *   1  Two clicks       a click every second; at 0:05 two clicks 3 ms apart
 *                       that only come apart when you zoom in close
 *   2  Long song        four minutes; a snap at exactly 2:30.000 to find
 *                       with the scroll bar
 *   3  Count-in         four beeps, then the music starts at exactly 0:02.000,
 *                       for setting the start right onto it (click, Shift-I)
 *   4  Sweep            a tone sliding from low to high, for Preview and Reset
 *
 * scripts/dev/make-sound-tests.mjs writes the same sounds as .wav files.
 */
import{newCue as m,newWorkspace as d}from"./engine.js";import{encodeWav as M}from"./demo.js";const i=Math.PI*2;export const TEST_SOUNDS={"Two clicks.wav":()=>{const e=new Float32Array(48e4);for(let n=0;n<10;n+=1)n!==5&&(e[n*48e3]=.8);return e[5*48e3]=.9,e[5*48e3+Math.round(.003*48e3)]=-.9,{rate:48e3,chans:[e]}},"Sweep.wav":()=>{const n=new Float32Array(384e3);let o=0;for(let t=0;t<384e3;t+=1){const a=30*100**(t/384e3);o+=i*a/48e3,n[t]=.6*Math.sin(o)*Math.min(1,t/2e3,(384e3-t)/2e3)}return{rate:48e3,chans:[n]}},"Long song.wav":()=>{const o=new Float32Array(768e4),t=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],a=r=>440*2**((r-69)/12);for(let r=0;r<768e4;r+=1){const h=r/32e3,l=t[Math.floor(h/2)%t.length];let u=0;for(const f of l)u+=Math.sin(i*a(f)*h);u*=.06;const w=h%.5;u+=.2*Math.sin(i*55*w)*Math.exp(-w*18),o[r]=u*Math.min(1,h/2,(240-h)/2)}const s=150*32e3;for(let r=0;r<160;r+=1)o[s+r]+=(r%2?-1:1)*.85*Math.exp(-r/40);return{rate:32e3,chans:[o]}},"Count-in.wav":()=>{const n=new Float32Array(336e3);for(let t=0;t<4;t+=1){const a=Math.round(t*.4*48e3);for(let s=0;s<48e3*.08;s+=1)n[a+s]=.5*Math.sin(i*(t===0?1320:880)*s/48e3)*(1-s/(48e3*.08))}const o=2*48e3;for(let t=o;t<336e3;t+=1){const a=(t-o)/48e3;n[t]=.55*(Math.sin(i*196*a)*.6+Math.sin(i*293.66*a)*.4)*Math.min(1,(336e3-t)/4e3)}return{rate:48e3,chans:[n]}}};export function testSound(c){const{rate:e,chans:n}=TEST_SOUNDS[c]();return{bytes:M(n,e),duration:n[0].length/e}}export function buildZoomTest(c){const e=d("Test: waveform zoom"),n={};for(const t of Object.keys(TEST_SOUNDS)){const{bytes:a,duration:s}=testSound(t);n[t]=c(e,t,a,s)}const o=(t,a)=>m("audio",{fileId:n[t],...a});return e.cues=[o("Two clicks.wav",{number:"1",name:"Two clicks: at 0:05 there are two, 3 ms apart"}),o("Long song.wav",{number:"2",name:"Long song: find the snap at 2:30"}),o("Count-in.wav",{number:"3",name:"Count-in: start it exactly at 0:02.000"}),o("Sweep.wav",{number:"4",name:"Sweep: Preview from where you click"})],e}
