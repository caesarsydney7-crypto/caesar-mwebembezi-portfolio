"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Asterisk, Code2, Dribbble, Github, Instagram, Linkedin, Menu, MessageCircle, MoveUpRight, X, Layers3, Lightbulb, MonitorSmartphone, Rocket, MousePointer2, Sparkles } from "lucide-react";

const projects = [
  { number: "01", name: "KIMZ Agrimarket", type: "Digital marketplace · Product design", year: "2026", tone: "lime", description: "A modern agricultural commerce experience connecting farmers, buyers and the people who move products.", challenge: "How might agricultural trade feel as accessible and intuitive as the best modern commerce platforms?", approach: "A marketplace concept with distinct customer, farmer and administration journeys, with a focus on clear information architecture and trust.", focus: ["Marketplace experience", "Multi-role journeys", "Commerce interface"], status: "Product in development" },
  { number: "02", name: "YONA Mobility", type: "Mobility platform · Interface design", year: "2026", tone: "violet", description: "A forward-looking mobility and on-demand services concept built around making everyday movement simpler.", challenge: "How can a mobility platform make requesting and managing everyday services feel effortless?", approach: "Exploring a connected service experience with clear actions, useful information and a scalable product direction.", focus: ["Mobility experience", "Service workflows", "Product concept"], status: "Concept & development" },
  { number: "03", name: "FIN CARTEL", type: "Brand direction · Digital concept", year: "2026", tone: "orange", description: "A clear, confident digital identity for an ambitious aquaculture and fish value-addition venture.", challenge: "How can a growing aquaculture venture communicate its purpose and ambition with confidence?", approach: "Developing a digital direction that brings the business story, opportunity and value proposition into focus.", focus: ["Brand direction", "Business storytelling", "Digital concept"], status: "Concept" },
];

const skills = [
  {name:"Web design",detail:"Visual hierarchy, layout systems and polished web experiences.",level:"CORE FOCUS"},
  {name:"Frontend development",detail:"Turning interface ideas into responsive, working web pages.",level:"BUILDING"},
  {name:"UI / UX design",detail:"Clear user journeys, thoughtful interactions and usable interfaces.",level:"CORE FOCUS"},
  {name:"Responsive interfaces",detail:"Designing for mobile, tablet and desktop screen sizes.",level:"PRACTICING"},
  {name:"Creative direction",detail:"Giving digital work a consistent visual point of view.",level:"EXPLORING"},
  {name:"Product thinking",detail:"Connecting user needs, business goals and practical features.",level:"BUILDING"},
];
const tools = ["HTML","CSS","JavaScript","TypeScript","React","Next.js","Tailwind CSS","Git & GitHub","Supabase","Vercel"];

const process = [
 {n:"01",icon:Lightbulb,title:"Understand",desc:"Start with the people, the problem and the purpose. Get clear on what the experience needs to achieve."},
 {n:"02",icon:Layers3,title:"Shape",desc:"Organise the content, map the journey and establish a visual direction before adding complexity."},
 {n:"03",icon:MonitorSmartphone,title:"Build",desc:"Bring the design to life with responsive layouts, purposeful interactions and careful implementation."},
 {n:"04",icon:Rocket,title:"Refine",desc:"Test the experience, improve the details and keep iterating until the result feels considered."},
];

function CustomCursor(){
 const [point,setPoint]=useState({x:-100,y:-100,active:false});
 useEffect(()=>{
  const move=(e:PointerEvent)=>setPoint({x:e.clientX,y:e.clientY,active:true});
  const leave=()=>setPoint(v=>({...v,active:false}));
  window.addEventListener("pointermove",move); document.addEventListener("mouseleave",leave);
  return()=>{window.removeEventListener("pointermove",move);document.removeEventListener("mouseleave",leave)};
 },[]);
 return <div className={point.active?"custom-cursor visible":"custom-cursor"} style={{transform:`translate3d(${point.x}px,${point.y}px,0)`}} aria-hidden="true"><MousePointer2 size={17}/></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeProject,setActiveProject]=useState<number|null>(null);
  const [activeSkill,setActiveSkill]=useState(0);
  const email = "caesarsydney7@gmail.com";
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = "mailto:" + email; }
  };

  return (
    <main>
      <CustomCursor/>
      <div className="grain" aria-hidden="true" />
      <header className="nav shell">
        <a className="wordmark" href="#top" aria-label="Caesar Mwebembezi home"><span className="mark">C<span>.</span></span><span className="wordmark-name">CAESAR MWEBEMBEZI<small>INDEPENDENT DIGITAL CREATIVE</small></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={() => setMenuOpen(false)}>WORK <sup>03</sup></a>
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="#expertise" onClick={() => setMenuOpen(false)}>EXPERTISE</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>PROCESS</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT <ArrowUpRight size={13}/></a>
        </nav>
        <a className="availability" href="#contact"><span /> AVAILABLE FOR SELECT PROJECTS</a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-kicker"><span>PORTFOLIO — 2026</span><span>KAMPALA, UGANDA <Asterisk size={14}/></span></div>
        <div className="hero-title-wrap">
          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [.2,.7,.2,1] }}>DESIGNING<br/><span className="outline">WHAT&apos;S</span> <em>NEXT.</em></motion.h1>
          <motion.div className="hero-side" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .35, duration: .7 }}><span className="side-index">01 / 04</span><p>I&apos;m Caesar — a web designer and digital creative focused on turning ambitious ideas into thoughtful online experiences.</p><a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDownRight/></a></motion.div>
        </div>
        <div className="hero-bottom"><span>CREATIVE THINKING. DIGITAL CRAFT.</span><a href="#work">SCROLL TO EXPLORE <ArrowDownRight size={14}/></a><span className="hero-year">© MMXXVI</span></div>
        <div className="hero-orbit" aria-hidden="true"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-core">C<span>.</span></div><span className="orbit-label">IDEAS IN<br/>MOTION ↗</span></div>
      </section>

      <section className="intro-band"><div className="shell intro-inner"><span className="eyebrow">THE APPROACH</span><p>Good design gets attention.<br/><span>Great experiences earn trust.</span></p><span className="intro-note">I bring design, technology<br/>and intention into one place.</span></div></section>

      <section className="section shell" id="work">
        <div className="section-head"><div><span className="eyebrow">01 — SELECTED WORK</span><h2>Ideas made<br/><em>tangible.</em></h2></div><p>A selection of concepts and digital ventures shaped by curiosity, problem-solving and a love for building things that matter.</p></div>
        <div className="project-list">{projects.map((project,i) => <motion.article className="project" key={project.number} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55}}><button className="project-open" onClick={()=>setActiveProject(activeProject===i?null:i)} aria-expanded={activeProject===i} aria-label={`View ${project.name} case study`}><div className={"project-art " + project.tone}><div className="art-top"><span>CM® — PROJECT {project.number}</span><span>{project.year}</span></div><div className="art-shape"><span>{project.number}</span><Asterisk strokeWidth={1}/></div><div className="art-bottom"><span>SELECTED DIGITAL EXPERIENCE</span><span className="view-case">VIEW CASE STUDY <ArrowUpRight size={16}/></span></div></div><div className="project-info"><div><span className="project-number">{project.number} / FEATURED PROJECT</span><h3>{project.name}</h3><span className="project-type">{project.type}</span></div><p>{project.description}</p><span className="project-arrow"><ArrowUpRight/></span></div></button>
          <AnimatePresence>{activeProject===i&&<motion.div className="case-study" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.35}}><div className="case-grid"><div><span className="eyebrow">THE CHALLENGE</span><p>{project.challenge}</p></div><div><span className="eyebrow">THE APPROACH</span><p>{project.approach}</p></div><div><span className="eyebrow">PROJECT FOCUS</span><div className="case-tags">{project.focus.map(tag=><span key={tag}>{tag}</span>)}</div></div><div><span className="eyebrow">STATUS</span><p>{project.status}</p></div></div></motion.div>}</AnimatePresence>
        </motion.article>)}</div>
        <div className="work-foot"><span>MORE WORK IS ALWAYS IN PROGRESS.</span><span>SCROLL. EXPLORE. IMAGINE. ↗</span></div>
      </section>

      <section className="about-section" id="about"><div className="shell about-grid"><div className="about-left"><span className="eyebrow">02 — A LITTLE ABOUT ME</span><div className="about-stamp"><span>CURIOUS<br/>BY NATURE</span><Asterisk size={50}/><small>CREATIVE BY DESIGN</small></div></div><div className="about-copy"><h2>Not just making<br/>things look good.<br/><em>Making them mean<br/>something.</em></h2><p className="about-lead">I&apos;m Caesar Mwebembezi, a web designer with a builder&apos;s mindset and a curiosity for what technology can make possible.</p><p>I care about the details people notice and the ones they don&apos;t: the rhythm of a layout, the clarity of a message, the feeling of an interaction. My goal is to create digital experiences that feel considered, work beautifully and leave a lasting impression.</p><a className="text-link" href="#contact">LET&apos;S CREATE SOMETHING <ArrowUpRight size={16}/></a></div></div></section>

      <section className="section shell expertise" id="expertise"><div className="section-head"><div><span className="eyebrow">03 — WHAT I BRING</span><h2>Creative mind.<br/><em>Technical hands.</em></h2></div><p>A growing toolkit for shaping ideas into useful, distinctive and engaging digital experiences.</p></div>
        <div className="expertise-grid"><div className="expertise-main"><Code2 size={34}/><span className="eyebrow">MY CORE DISCIPLINES</span><h3>Design with purpose.<br/>Build with precision.</h3><p>From the first sketch to the final responsive detail, I enjoy connecting the visual and technical sides of the web.</p></div><div className="skill-explorer"><div className="skill-list">{skills.map((skill,i)=><button className={activeSkill===i?"skill selected":"skill"} key={skill.name} onClick={()=>setActiveSkill(i)}><span>0{i+1}</span><strong>{skill.name}</strong><ArrowUpRight size={17}/></button>)}</div><div className="skill-detail"><span className="eyebrow">SKILL / 0{activeSkill+1}</span><h3>{skills[activeSkill].name}</h3><p>{skills[activeSkill].detail}</p><span className="skill-level">{skills[activeSkill].level}</span></div></div></div>
        <div className="toolkit"><div><span className="eyebrow">THE TOOLKIT</span><h3>Tools I&apos;m working with.</h3></div><div className="tool-chips">{tools.map(tool=><span key={tool}>{tool}</span>)}</div></div>
        <div className="tool-note"><span>ALWAYS LEARNING</span><span>Curiosity is part of the toolkit. The web never stands still, and neither do I.</span></div>
      </section>

      <section className="process-section" id="process"><div className="shell"><div className="section-head"><div><span className="eyebrow">04 — HOW I WORK</span><h2>A process built<br/><em>around people.</em></h2></div><p>Good work is rarely one big moment. It is a series of thoughtful decisions, made in the right order.</p></div><div className="process-grid">{process.map((step,i)=>{const Icon=step.icon;return <motion.article className="process-card" key={step.n} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.08,duration:.45}}><div className="process-top"><span>{step.n}</span><Icon size={25}/></div><h3>{step.title}</h3><p>{step.desc}</p><span className="process-line"/></motion.article>})}</div></div></section>

      <section className="timeline-section shell"><div className="section-head"><div><span className="eyebrow">05 — THE JOURNEY</span><h2>Learning by<br/><em>making.</em></h2></div><p>A developing practice shaped by hands-on projects, experimentation and a commitment to keep improving.</p></div><div className="timeline"><article><span className="timeline-date">2025 — NOW</span><div><span className="timeline-dot"/><h3>Independent learning &amp; web design</h3><p>Developing web design and frontend skills through practical exploration, interface experiments and building for the web.</p></div><span className="timeline-tag">ONGOING</span></article><article><span className="timeline-date">2026</span><div><span className="timeline-dot"/><h3>Digital product concepts</h3><p>Working on ambitious ideas including KIMZ Agrimarket and YONA Mobility, exploring product structure, user journeys and implementation.</p></div><span className="timeline-tag">IN PROGRESS</span></article><article><span className="timeline-date">NEXT</span><div><span className="timeline-dot"/><h3>More ideas. Better experiences.</h3><p>Continuing to learn, collaborate and turn meaningful problems into useful digital products.</p></div><span className="timeline-tag">UP AHEAD</span></article></div></section>

      <section className="contact-section" id="contact"><div className="shell"><span className="eyebrow">06 — HAVE A GOOD ONE IN MIND?</span><h2>LET&apos;S MAKE<br/><em>IT HAPPEN.</em></h2><div className="contact-bottom"><p>Have a project, an idea, or a challenge worth solving? I&apos;d love to hear about it.</p><button className="contact-email" onClick={copyEmail}>{copied ? "EMAIL COPIED ✓" : "COPY EMAIL ADDRESS"} <ArrowUpRight size={18}/></button><a className="contact-whatsapp" href="https://wa.me/256760931821" target="_blank" rel="noreferrer">MESSAGE ON WHATSAPP <ArrowUpRight size={18}/></a></div></div></section>

      <footer className="footer shell"><a className="footer-brand" href="#top">CAESAR<span>.</span></a><span>DESIGNED WITH INTENTION · © 2026</span><div className="socials"><a href="https://github.com/caesarsydney7-crypto" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="https://www.instagram.com/its_czar_/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a><a href="https://wa.me/256760931821" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a><a href="https://dribbble.com/" target="_blank" rel="noreferrer" aria-label="Dribbble"><Dribbble/></a></div><a className="back-top" href="#top">BACK TO TOP <MoveUpRight size={14}/></a></footer>
    </main>
  );
}
