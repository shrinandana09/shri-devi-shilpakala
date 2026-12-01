import React,{useState,useEffect,useCallback} from 'react';
import linga2 from './assets/linga2.jpg';
import deviFace from './assets/deviFace.jpg';
import lotusPed from './assets/lotusPed.jpg';
import nandiFront from './assets/nandiFront.jpg';
import pedBlack from './assets/pedBlack.jpg';
import linga1 from './assets/linga1.jpg';
import owner from './assets/owner.jpg';
import devi from './assets/devi.jpg';
import pedStone from './assets/pedStone.jpg';
import vishnu from './assets/vishnu.jpg';
import nandiSide from './assets/nandiSide.jpg';
import nandiRough from './assets/nandiRough.jpg';
import './index.css';
const PHONE="9980898260",WA="919980898260";
const ADDR="Sri Devi Kripa, Surekha Nagara, Jodukatte, Karkala – 574107";
const MAP="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Jodukatte, Karkala 574107");
const P={
phone:"M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z",
pin:"M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z",
wa:"M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.4z",
chk:"M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z",
arr:"M4 11h12.2l-5.6-5.6L12 4l8 8-8 8-1.4-1.4 5.6-5.6H4z",
x:"M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6z",
menu:"M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z",
l:"M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z",r:"M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z",
chisel:"M14.7 3.3 20.7 9.3 18.6 11.4l-1.3-1.3-8.8 8.8a2 2 0 0 1-1.4.6H4v-3.1c0-.5.2-1 .6-1.4l8.8-8.8-1.3-1.3zM6 17.5V18h.5l8.8-8.8-.5-.5z",
star:"M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.1L12 17.7 5.7 21.3l1.7-7.1L2 9.5l7.1-.6z",
hand:"M12 2c-.8 0-1.5.7-1.5 1.5V10h-1V4.5a1.5 1.5 0 0 0-3 0V13l-1.8-1.6a1.5 1.5 0 0 0-2.1 2.1L8 19.5c1 1.3 2.5 2.5 5 2.5 3.6 0 6-2.6 6-6.5V7.5a1.5 1.5 0 0 0-3 0V10h-1V3.5C14 2.7 13.3 2 12.5 2z",
truck:"M3 5h11v4h4l3 3.5V17h-2a3 3 0 0 1-6 0H9a3 3 0 0 1-6 0zm3 10a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
pen:"M3 17.3V21h3.7L17.8 9.9l-3.7-3.7zM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0l-1.8 1.8 3.7 3.7z",
rock:"M3 19 8 8l4 5 3-4 6 10z"};
const Ic=({n,...p})=><svg className="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}><path d={P[n]}/></svg>;
const Lotus=()=><svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F6BE4A"/><stop offset="1" stopColor="#E8590C"/></linearGradient></defs><circle cx="24" cy="24" r="23" fill="#FFF3DE" stroke="url(#lg)" strokeWidth="1.5"/><path d="M24 9c4 5 5 11 0 18-5-7-4-13 0-18zM13 17c6 1 10 6 11 13-7 0-11-5-11-13zM35 17c0 8-4 13-11 13 1-7 5-12 11-13zM12 33h24c-3 5-8 7-12 7s-9-2-12-7z" fill="url(#lg)"/></svg>;
const I={linga2,deviFace,lotusPed,nandiFront,pedBlack,linga1,owner,devi,pedStone,vishnu,nandiSide,nandiRough};
const Mandala=({cls})=><svg className={cls} viewBox="-100 -100 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth=".6">{[...Array(24)].map((_,i)=><ellipse key={i} rx="9" ry="46" cy="-46" transform={`rotate(${i*15})`} opacity={i%2?.5:.95}/>)}<circle r="97" strokeDasharray="2 3"/><circle r="52"/><circle r="30"/></g></svg>;
const Sparks=()=><div className="sparks" aria-hidden="true">{[...Array(12)].map((_,i)=><span key={i} style={{left:(i*8.4+3)+"%",animationDelay:(i*1.1)+"s",animationDuration:(8+i%4*2.5)+"s",width:4+i%3*3,height:4+i%3*3}}/>)}</div>;
let rvIO;
function setupReveal(){
if(!rvIO)rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rvIO.unobserve(e.target)}}),{threshold:.1,rootMargin:"0px 0px -30px 0px"});
document.querySelectorAll(".head,.svc,.step,.val,.cc,.form,.band,.it,.own,.ab>div:last-child,.pair img,.stone>*,.chk li,.filters").forEach(el=>{if(el.dataset.rv)return;el.dataset.rv=1;el.classList.add("rv");el.style.animationDelay=([...el.parentElement.children].indexOf(el)%4)*110+"ms";rvIO.observe(el)})}
const GAL=[
{k:"vishnu",t:"Sri Vishnu with prabhavali",c:"Deities"},
{k:"devi",t:"Goddess on lotus peetha",c:"Deities"},
{k:"deviFace",t:"Devi – face and crown detail",c:"Deities"},
{k:"linga1",t:"Shivalinga with pani peetha",c:"Shivalinga"},
{k:"linga2",t:"Shivalinga on stone base",c:"Shivalinga"},
{k:"nandiFront",t:"Nandi – front view",c:"Nandi"},
{k:"nandiSide",t:"Nandi – finished side view",c:"Nandi"},
{k:"nandiRough",t:"Nandi – carving in progress",c:"Nandi"},
{k:"lotusPed",t:"Lotus-topped tulsi peetha",c:"Peethas"},
{k:"pedStone",t:"Carved peetha with granite base",c:"Peethas"},
{k:"pedBlack",t:"Black stone temple peetha",c:"Peethas"}];
const CATS=["All","Deities","Shivalinga","Nandi","Peethas"];
const go=h=>{location.hash=h};
function useRoute(){const g=()=>{const h=location.hash.slice(1);return["home","about","gallery","contact"].includes(h)?h:"home"};
const[r,s]=useState(g);useEffect(()=>{const f=()=>{s(g());window.scrollTo(0,0)};window.addEventListener("hashchange",f);return()=>window.removeEventListener("hashchange",f)},[]);return r}
function Header({r}){const[o,so]=useState(false);const[pg,sp]=useState(0);useEffect(()=>{const f=()=>{const h=document.documentElement;sp(h.scrollTop/((h.scrollHeight-h.clientHeight)||1))};f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f)},[]);
const L=[["home","Home"],["about","About"],["gallery","Gallery"],["contact","Contact"]];
return <header><i className="prog" style={{transform:`scaleX(${pg})`}}/><div className="wrap nav">
<button className="logo" onClick={()=>go("home")} aria-label="Shri Devi Shilpakala home"><Lotus/><span><b>Shri Devi Shilpakala</b><small>STONE SCULPTORS · KARKALA</small></span></button>
<button className="burger" onClick={()=>so(!o)} aria-label="Menu" aria-expanded={o}><Ic n={o?"x":"menu"} style={{width:24,height:24}}/></button>
<nav className={"links"+(o?" open":"")}>{L.map(([k,t])=><button key={k} className={"nl"+(r===k?" on":"")} onClick={()=>{go(k);so(false)}}>{t}</button>)}
<a className="call" href={"tel:+91"+PHONE}><Ic n="phone"/>{PHONE}</a></nav></div></header>}
function Head({k,t,p,c}){return <div className={"head"+(c?" c":"")}><div className="kick">{k}</div><h2>{t}</h2>{p&&<p>{p}</p>}</div>}
function Home(){
const S=[
{i:"star",t:"Deity idols",p:"Vishnu, Devi, Ganesha and more in black Krishna shila, with fine jewellery, crowns and prabhavali.",k:"vishnu",pos:"50% 25%"},
{i:"rock",t:"Shivalinga & peetha",p:"Smooth, well-proportioned lingas with pani peetha, ready for temple or home shrine.",k:"linga2"},
{i:"hand",t:"Nandi sculptures",p:"Seated Nandi in many sizes, carved with bells, garlands and decorated saddle cloth.",k:"nandiSide"},
{i:"chisel",t:"Temple peethas",p:"Lotus-topped tulsi and deepa peethas, pedestals and carved bases for any shrine.",k:"lotusPed"},
{i:"pen",t:"Custom commissions",p:"Share a photo or a drawing and we will carve it to your size, stone and finish.",k:"devi"},
{i:"truck",t:"Careful delivery",p:"Stone work is packed and handled with care so it reaches your temple intact.",k:"pedStone"}];
const ST=[["rock","Choose the stone","We help you pick the right shila for the deity, size and place."],["pen","Agree the design","Proportions, ornament and posture are decided with you before carving."],["chisel","Carve by hand","Chisel, patience and years of practice shape every curve and jewel."],["truck","Finish & deliver","Polishing, detailing and safe packing to your doorstep or temple."]];
return <>
<section className="hero"><Sparks/><div className="wrap"><div>
<span className="tag"><Ic n="pin"/>Jodukatte, Karkala · Karnataka</span>
<h1>Where stone turns into <em>devotion</em></h1>
<p className="lead">Shri Devi Shilpakala carves deities, Shivalingas, Nandi and temple peethas by hand in the traditional shilpa style of Karkala.</p>
<div className="cta"><button className="btn b1" onClick={()=>go("gallery")}>View our work <Ic n="arr"/></button><a className="btn b2" href={"tel:+91"+PHONE}><Ic n="phone"/>Call {PHONE}</a></div></div>
<div className="arch"><Mandala cls="mand"/><div className="frame"><img src={I.vishnu} alt="Hand-carved black stone Vishnu idol with ornate prabhavali"/></div>
<div className="badge"><Ic n="chisel"/><div><b>100% hand-carved</b><small>Black Krishna shila, finished to order</small></div></div></div></div></section>
<div className="marq" aria-hidden="true"><div>{[0,1].map(n=><React.Fragment key={n}>{["Deity idols","Shivalingas","Nandi","Tulsi peethas","Temple pedestals","Custom carving"].map(t=><span key={t+n}>{t} <i>✦</i></span>)}</React.Fragment>)}</div></div>
<section className="sec"><div className="wrap"><Head c k="What we make" t="Sacred stone work for temples and homes" p="From a single deepa peetha to a full deity with arch, every piece is carved with the same care."/>
<div className="grid3">{S.map(s=><article className="svc" key={s.t}><div className="ph"><div><img src={I[s.k]} alt={s.t} loading="lazy" style={{objectPosition:s.pos||"center"}}/></div><span className="ico"><Ic n={s.i} style={{width:26,height:26}}/></span></div><div className="tx"><h3>{s.t}</h3><p>{s.p}</p></div></article>)}</div></div></section>
<section className="sec show"><div className="wrap"><div>
<div className="kick">Craft in detail</div><h2>Every crown, bead and petal is chiselled, not moulded</h2>
<p style={{margin:"16px 0 0"}}>Our sculptors work from rough shila to polished idol, keeping the proportions and ornament of traditional temple art.</p>
<ul className="chk">{["Durable black Krishna shila and granite","Traditional iconography and proportions","Sizes from home shrine to temple sanctum"].map(t=><li key={t}><Ic n="chk"/>{t}</li>)}</ul>
<button className="btn b1" onClick={()=>go("about")}>Meet the workshop <Ic n="arr"/></button></div>
<div className="pair"><img src={I.deviFace} alt="Close-up of carved goddess face and crown" loading="lazy"/><img src={I.nandiFront} alt="Carved Nandi front view" loading="lazy"/></div></div></section>
<section className="sec"><div className="wrap"><Head c k="How it works" t="From rough stone to finished shrine"/>
<div className="steps">{ST.map(([i,t,p])=><div className="step" key={t}><Ic n={i}/><h3>{t}</h3><p>{p}</p></div>)}</div></div></section>
<section className="sec alt"><div className="wrap"><div className="head" style={{display:"flex",justifyContent:"space-between",alignItems:"end",maxWidth:"none",flexWrap:"wrap",gap:16}}><div><div className="kick">Recent work</div><h2 style={{fontSize:"clamp(36px,5vw,58px)"}}>From our workshop</h2></div><button className="btn b3" onClick={()=>go("gallery")}>Full gallery <Ic n="arr"/></button></div>
<div className="grid3">{["linga1","nandiSide","pedBlack"].map(k=>{const g=GAL.find(x=>x.k===k);return <button key={k} className="it" style={{margin:0}} onClick={()=>go("gallery")}><img src={I[k]} alt={g.t} loading="lazy" style={{aspectRatio:"4/5",objectFit:"cover"}}/><span className="cap"><b>{g.t}</b><small>{g.c}</small></span></button>})}</div></div></section>
<section className="sec" style={{paddingTop:0}}><div className="wrap"><div className="band"><div><h2>Planning a deity, linga or peetha?</h2><p>Call or WhatsApp P Ganesh to discuss size, stone and price.</p></div>
<div className="cta"><a className="btn b3" href={"tel:+91"+PHONE}><Ic n="phone"/>{PHONE}</a><a className="btn" style={{background:"#fff",color:"#1c0c02"}} href={"https://wa.me/"+WA} target="_blank" rel="noopener"><Ic n="wa"/>WhatsApp</a></div></div></div></section></>}
function About(){
const V=[["hand","Hand-carved","Chisel and mallet, not machines, shape the final detail."],["star","Tradition","Iconography follows classical shilpa shastra proportions."],["chk","Honest work","Clear quotes and no shortcuts on stone quality."],["truck","Delivered right","Packed and moved with the care a sacred piece deserves."]];
return <>
<section className="ph-hero"><Mandala cls="mand2"/><div className="wrap"><h1>About Shri Devi Shilpakala</h1><p>A Karkala stone-carving workshop, led by P Ganesh.</p></div></section>
<section className="sec"><div className="wrap ab"><div className="own"><img src={I.owner} alt="P Ganesh, owner of Shri Devi Shilpakala"/><div className="cap"><b>P Ganesh</b>Owner · Shri Devi Shilpakala</div></div>
<div><div className="kick">Our story</div><h2>Carving from the town of sculptors</h2>
<p>Karkala is known across Karnataka for its stone temples and monolithic sculpture. Shri Devi Shilpakala carries that tradition forward from our workshop at Jodukatte, creating idols and temple pieces for devotees, trusts and homes.</p>
<p>Under the guidance of owner P Ganesh, each commission begins with a conversation about the deity, the space and the stone, and ends only when every ornament and expression feels right.</p>
<div className="cta" style={{marginTop:26}}><a className="btn b1" href={"tel:+91"+PHONE}><Ic n="phone"/>Talk to P Ganesh</a><button className="btn b3" onClick={()=>go("gallery")}>See our work <Ic n="arr"/></button></div></div></div></section>
<section className="sec alt"><div className="wrap"><Head c k="What we stand for" t="Craft you can trust"/><div className="vals">{V.map(([i,t,p])=><div className="val" key={t}><Ic n={i}/><h3>{t}</h3><p>{p}</p></div>)}</div></div></section>
<section className="sec"><div className="wrap stone"><img src={I.nandiRough} alt="Nandi sculpture at roughing stage" loading="lazy"/><div><div className="kick">Process</div><h2 style={{fontSize:"clamp(34px,4.6vw,54px)",marginBottom:16}}>Slow work, lasting results</h2><p style={{color:"var(--mute)"}}>A rough block is first shaped to the outline, then carved layer by layer. Fine detailing and polishing give the dark, even finish seen in our completed pieces.</p><p style={{color:"var(--mute)"}}>We work in Krishna shila (black stone) and granite, and can guide you on which suits your size, budget and climate.</p></div></div></section>
<section className="sec" style={{paddingTop:0}}><div className="wrap"><div className="band"><div><h2>Visit the workshop in Karkala</h2><p>{ADDR}</p></div><a className="btn b3" href={MAP} target="_blank" rel="noopener"><Ic n="pin"/>Open in Maps</a></div></div></section></>}
function Gallery(){const[f,sf]=useState("All");const[o,so]=useState(null);
const list=GAL.filter(g=>f==="All"||g.c===f);
const nav=useCallback(d=>so(i=>i===null?i:(i+d+list.length)%list.length),[list.length]);
useEffect(()=>{if(o===null)return;const h=e=>{if(e.key==="Escape")so(null);if(e.key==="ArrowRight")nav(1);if(e.key==="ArrowLeft")nav(-1)};window.addEventListener("keydown",h);document.body.style.overflow="hidden";return()=>{window.removeEventListener("keydown",h);document.body.style.overflow=""}},[o,nav]);
useEffect(()=>{const id=setTimeout(setupReveal,40);return()=>clearTimeout(id)},[f]);
const cur=o!==null?list[o]:null;
return <>
<section className="ph-hero"><Mandala cls="mand2"/><div className="wrap"><h1>Our Gallery</h1><p>Real pieces from our workshop, from rough carving to final finish.</p></div></section>
<section className="sec"><div className="wrap"><div className="filters" role="tablist">{CATS.map(c=><button key={c} className={"fl"+(f===c?" on":"")} onClick={()=>sf(c)}>{c}</button>)}</div>
<div className="mas">{list.map((g,i)=><button key={g.k} className="it" onClick={()=>so(i)} aria-label={"View "+g.t}><img src={I[g.k]} alt={g.t} loading="lazy"/><span className="cap"><b>{g.t}</b><small>{g.c}</small></span></button>)}</div></div></section>
{cur&&<div className="lb" role="dialog" aria-modal="true" onClick={()=>so(null)}>
<button className="x" aria-label="Close" onClick={()=>so(null)}><Ic n="x"/></button>
<button className="pv" aria-label="Previous" onClick={e=>{e.stopPropagation();nav(-1)}}><Ic n="l"/></button>
<button className="nx" aria-label="Next" onClick={e=>{e.stopPropagation();nav(1)}}><Ic n="r"/></button>
<figure onClick={e=>e.stopPropagation()}><img src={I[cur.k]} alt={cur.t}/><figcaption>{cur.t}</figcaption></figure></div>}
<section className="sec" style={{paddingTop:0}}><div className="wrap"><div className="band"><div><h2>Like what you see?</h2><p>Tell us what you need and we will carve it for you.</p></div><button className="btn b3" onClick={()=>go("contact")}>Get a quote <Ic n="arr"/></button></div></div></section></>}
function Contact(){const[d,sd]=useState({n:"",p:"",t:"Deity idol",m:""});const[e,se]=useState("");
const u=k=>ev=>sd({...d,[k]:ev.target.value});
const send=()=>{if(!d.n.trim()||!d.m.trim()){se("Please enter your name and a short message.");return}se("");
const txt=`Namaste, I am ${d.n}${d.p?" ("+d.p+")":""}. I am interested in: ${d.t}.\n${d.m}`;
window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(txt),"_blank","noopener")};
return <>
<section className="ph-hero"><Mandala cls="mand2"/><div className="wrap"><h1>Contact Us</h1><p>Call, message or visit our workshop in Karkala.</p></div></section>
<section className="sec"><div className="wrap cg"><div>
<div className="cc"><div className="i"><Ic n="phone"/></div><div><h3>Call P Ganesh</h3><p><a href={"tel:+91"+PHONE}>+91 {PHONE}</a></p></div></div>
<div className="cc"><div className="i"><Ic n="wa"/></div><div><h3>WhatsApp</h3><p>Send photos or drawings.<br/><a href={"https://wa.me/"+WA} target="_blank" rel="noopener">Chat on WhatsApp</a></p></div></div>
<div className="cc"><div className="i"><Ic n="pin"/></div><div><h3>Workshop & office</h3><p>{ADDR}</p><p><a href={MAP} target="_blank" rel="noopener">Get directions</a></p></div></div></div>
<div className="form"><h3>Request a quote</h3><p>Fill this in and it opens WhatsApp with your message ready to send.</p>
<label htmlFor="n">Your name</label><input id="n" value={d.n} onChange={u("n")} autoComplete="name"/>
<label htmlFor="p">Phone (optional)</label><input id="p" type="tel" value={d.p} onChange={u("p")} autoComplete="tel"/>
<label htmlFor="t">I need</label><select id="t" value={d.t} onChange={u("t")}>{["Deity idol","Shivalinga","Nandi","Peetha / pedestal","Custom carving","Other"].map(x=><option key={x}>{x}</option>)}</select>
<label htmlFor="m">Message</label><textarea id="m" rows="4" value={d.m} onChange={u("m")} placeholder="Deity, size, stone, where it will be installed"/>
{e&&<div className="err" role="alert">{e}</div>}
<button className="btn b1" onClick={send}><Ic n="wa"/>Send on WhatsApp</button></div></div></section></>}
function Footer(){return <footer><div className="wrap"><div className="fg">
<div><div className="logo" style={{marginBottom:14}}><Lotus/><span><b>Shri Devi Shilpakala</b><small>STONE SCULPTORS</small></span></div><p>Hand-carved deities, Shivalingas, Nandi and temple peethas from Karkala.</p></div>
<div><h4>Explore</h4><ul>{["home","about","gallery","contact"].map(k=><li key={k}><a href={"#"+k} style={{textTransform:"capitalize"}}>{k}</a></li>)}</ul></div>
<div><h4>Visit & call</h4><p>Owner: P Ganesh</p><p>{ADDR}</p><p><a href={"tel:+91"+PHONE}>+91 {PHONE}</a></p></div></div>
<div className="fb"><span>© 2026 Shri Devi Shilpakala. All rights reserved.</span><span>Made with devotion in Karkala</span></div></div></footer>}
function App(){const r=useRoute();const V={home:Home,about:About,gallery:Gallery,contact:Contact}[r];
useEffect(()=>{const id=setTimeout(setupReveal,60);return()=>clearTimeout(id)},[r]);
useEffect(()=>{document.title={home:"Shri Devi Shilpakala – Stone Sculptors, Karkala",about:"About – Shri Devi Shilpakala",gallery:"Gallery – Shri Devi Shilpakala",contact:"Contact – Shri Devi Shilpakala"}[r]},[r]);
return <><Header r={r}/><main><V/></main><Footer/><a className="fab" href={"https://wa.me/"+WA} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Ic n="wa"/></a></>}
export default App;
