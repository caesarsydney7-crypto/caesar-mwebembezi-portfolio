"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Asterisk, Code2, Github, Instagram, Mail, Menu, MessageCircle, MoveUpRight, X, Layers3, Lightbulb, MonitorSmartphone, Rocket } from "lucide-react";

const projects = [
  { number: "01", name: "KIMZ Agrimarket", type: "Agricultural marketplace · Digital product", year: "2026", tone: "lime", description: "A digital agricultural marketplace designed to connect farmers, buyers and the people who move products.", challenge: "How might agricultural trade feel as accessible and intuitive as the best modern commerce platforms?", approach: "Building a marketplace experience with distinct customer, farmer and administration journeys, with a focus on clear information architecture, trust and practical commerce workflows.", focus: ["Marketplace experience", "Multi-role journeys", "Commerce interface"], status: "Active project · In development", href: "https://kimz-agrimarket.com" },
  { number: "02", name: "NEXORA", type: "Urban technology · City discovery", year: "2026", tone: "violet", description: "A city discovery concept bringing useful places, local services and everyday destinations into one clear view.", challenge: "How can people discover useful places and services without the noise?", approach: "A searchable city guide prototype with neighbourhood filters, place categories and saveable destinations.", focus: ["City discovery", "Search & filtering", "Saved places"], status: "Original interactive prototype", href: "/nexora" },
  { number: "03", name: "MONTRA", type: "Fintech · Personal finance", year: "2026", tone: "orange", description: "A personal finance command centre for understanding cash flow and making savings goals tangible.", challenge: "How can everyday money decisions become easier to understand?", approach: "An interactive finance dashboard with editable sample income, spending and savings figures, live balance calculations and goal progress.", focus: ["Cash-flow overview", "Budget inputs", "Savings goals"], status: "Original interactive prototype · No accounts connected", href: "/montra" },
  { number: "04", name: "VYBE", type: "Education technology · Microlearning", year: "2026", tone: "pink", description: "A bite-sized learning playground built around short challenges, useful feedback and visible progress.", challenge: "How might learning feel more active, rewarding and approachable?", approach: "A short interactive quiz experience with immediate explanations, progress indication and replay.", focus: ["Microlearning", "Interactive challenges", "Progress feedback"], status: "Original interactive prototype", href: "/vybe" },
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

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeProject,setActiveProject]=useState<number|null>(null);
  const [activeSkill,setActiveSkill]=useState(0);
  const [scrollProgress,setScrollProgress]=useState(0);
  useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setScrollProgress(max>0?(window.scrollY/max)*100:0)};window.addEventListener("scroll",update,{passive:true});update();return()=>window.removeEventListener("scroll",update)},[]);
  const exploreRandomProject=()=>{const index=Math.floor(Math.random()*projects.length);setActiveProject(index);document.getElementById("work")?.scrollIntoView({behavior:"smooth"})};
  const email = "caesarsydney7@gmail.com";
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = "mailto:" + email; }
  };

  return (
    <main>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <header className="nav shell">
        <a className="wordmark" href="#top" aria-label="Caesar Mwebembezi home"><span className="mark">C<span>.</span></span><span className="wordmark-name">CAESAR MWEBEMBEZI<small>INDEPENDENT DIGITAL CREATIVE</small></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={() => setMenuOpen(false)}>WORK <sup>04</sup></a>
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
          <h1 className="hero-title-animate">DESIGNING<br/><span className="outline">WHAT&apos;S</span> <em>NEXT.</em></h1>
          <div className="hero-side hero-side-animate"><span className="side-index">01 / 04</span><p>I&apos;m Caesar — a web designer and digital creative focused on turning ambitious ideas into thoughtful online experiences.</p><a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDownRight/></a></div>
        </div>
        <div className="hero-bottom"><span>CREATIVE THINKING. DIGITAL CRAFT.</span><a href="#work">SCROLL TO EXPLORE <ArrowDownRight size={14}/></a><button className="surprise-button" onClick={exploreRandomProject}>SURPRISE ME <Asterisk size={14}/></button><span className="hero-year">© MMXXVI</span></div>
        <div className="hero-orbit" aria-hidden="true"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-core">C<span>.</span></div><span className="orbit-label">IDEAS IN<br/>MOTION ↗</span></div>
      </section>

      <div className="marquee-band" aria-label="Design build create repeat"><div className="marquee-track">{Array.from({length:4},(_,i)=><span key={i}>DESIGN <b>✳</b> BUILD <b>✳</b> CREATE <b>✳</b> REPEAT <b>✳</b> </span>)}</div></div>\n\n      <section className="intro-band"><div className="shell intro-inner"><span className="eyebrow">THE APPROACH</span><p>Good design gets attention.<br/><span>Great experiences earn trust.</span></p><span className="intro-note">I bring design, technology<br/>and intention into one place.</span></div></section>

      <section className="section shell" id="work">
        <div className="section-head"><div><span className="eyebrow">01 — SELECTED WORK</span><h2>Ideas made<br/><em>tangible.</em></h2></div><p>A growing body of original digital work, shaped by curiosity, problem-solving and a love for building things that matter.</p></div>
        <div className="project-list">{projects.map((project,i) => <article className="project reveal-on-scroll" key={project.number}><button className="project-open" onClick={()=>setActiveProject(activeProject===i?null:i)} aria-expanded={activeProject===i} aria-label={`View ${project.name} case study`}><div className={"project-art " + project.tone}><div className="art-top"><span>CM® — PROJECT {project.number}</span><span>{project.year}</span></div><div className="art-shape"><span>{project.number}</span><Asterisk strokeWidth={1}/></div><div className="art-bottom"><span>SELECTED DIGITAL EXPERIENCE</span><span className="view-case">VIEW CASE STUDY <ArrowUpRight size={16}/></span></div></div><div className="project-info"><div><span className="project-number">{project.number} / FEATURED PROJECT</span><h3>{project.name}</h3><span className="project-type">{project.type}</span></div><p>{project.description}</p><span className="project-arrow"><ArrowUpRight/></span></div></button><a className="text-link" href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel={project.href.startsWith("http") ? "noreferrer" : undefined}>OPEN PROJECT <ArrowUpRight size={16}/></a>
          {activeProject===i&&<div className="case-study case-study-animate"><div className="case-grid"><div><span className="eyebrow">THE CHALLENGE</span><p>{project.challenge}</p></div><div><span className="eyebrow">THE APPROACH</span><p>{project.approach}</p></div><div><span className="eyebrow">PROJECT FOCUS</span><div className="case-tags">{project.focus.map(tag=><span key={tag}>{tag}</span>)}</div></div><div><span className="eyebrow">STATUS</span><p>{project.status}</p></div></div></div>}
        </article>)}</div>
        <div className="work-foot"><span>FOUR PROJECTS. ORIGINAL IDEAS IN MOTION.</span><span>SCROLL. EXPLORE. IMAGINE. ↗</span></div>
      </section>

      <section className="about-section" id="about"><div className="shell about-grid"><div className="about-left"><span className="eyebrow">02 — A LITTLE ABOUT ME</span><div className="about-stamp"><span>CURIOUS<br/>BY NATURE</span><Asterisk size={50}/><small>CREATIVE BY DESIGN</small></div></div><div className="about-copy"><h2>Not just making<br/>things look good.<br/><em>Making them mean<br/>something.</em></h2><p className="about-lead">I&apos;m Caesar Mwebembezi, a web designer with a builder&apos;s mindset and a curiosity for what technology can make possible.</p><p>I care about the details people notice and the ones they don&apos;t: the rhythm of a layout, the clarity of a message, the feeling of an interaction. My goal is to create digital experiences that feel considered, work beautifully and leave a lasting impression.</p><a className="text-link" href="#contact">LET&apos;S CREATE SOMETHING <ArrowUpRight size={16}/></a></div></div></section>

      <section className="section shell expertise" id="expertise"><div className="section-head"><div><span className="eyebrow">03 — WHAT I BRING</span><h2>Creative mind.<br/><em>Technical hands.</em></h2></div><p>A growing toolkit for shaping ideas into useful, distinctive and engaging digital experiences.</p></div>
        <div className="expertise-grid"><div className="expertise-main"><Code2 size={34}/><span className="eyebrow">MY CORE DISCIPLINES</span><h3>Design with purpose.<br/>Build with precision.</h3><p>From the first sketch to the final responsive detail, I enjoy connecting the visual and technical sides of the web.</p></div><div className="skill-explorer"><div className="skill-list">{skills.map((skill,i)=><button className={activeSkill===i?"skill selected":"skill"} key={skill.name} onClick={()=>setActiveSkill(i)}><span>0{i+1}</span><strong>{skill.name}</strong><ArrowUpRight size={17}/></button>)}</div><div className="skill-detail"><span className="eyebrow">SKILL / 0{activeSkill+1}</span><h3>{skills[activeSkill].name}</h3><p>{skills[activeSkill].detail}</p><span className="skill-level">{skills[activeSkill].level}</span></div></div></div>
        <div className="toolkit"><div><span className="eyebrow">THE TOOLKIT</span><h3>Tools I&apos;m working with.</h3></div><div className="tool-chips">{tools.map(tool=><span key={tool}>{tool}</span>)}</div></div>
        <div className="tool-note"><span>ALWAYS LEARNING</span><span>Curiosity is part of the toolkit. The web never stands still, and neither do I.</span></div>
      </section>

      <section className="process-section" id="process"><div className="shell"><div className="section-head"><div><span className="eyebrow">04 — HOW I WORK</span><h2>A process built<br/><em>around people.</em></h2></div><p>Good work is rarely one big moment. It is a series of thoughtful decisions, made in the right order.</p></div><div className="process-grid">{process.map((step,i)=>{const Icon=step.icon;return <article className="process-card reveal-on-scroll" key={step.n} style={{ animationDelay: `${i * 80}ms` }}><div className="process-top"><span>{step.n}</span><Icon size={25}/></div><h3>{step.title}</h3><p>{step.desc}</p><span className="process-line"/></article>})}</div></div></section>

      <section className="timeline-section shell"><div className="section-head"><div><span className="eyebrow">05 — THE JOURNEY</span><h2>Learning by<br/><em>making.</em></h2></div><p>A developing practice shaped by hands-on projects, experimentation and a commitment to keep improving.</p></div><div className="timeline"><article><span className="timeline-date">2025 — NOW</span><div><span className="timeline-dot"/><h3>Independent learning &amp; web design</h3><p>Developing web design and frontend skills through practical exploration, interface experiments and building for the web.</p></div><span className="timeline-tag">ONGOING</span></article><article><span className="timeline-date">2026</span><div><span className="timeline-dot"/><h3>Digital product concepts</h3><p>Developing KIMZ Agrimarket and building original prototypes in urban discovery, personal finance and interactive learning.</p></div><span className="timeline-tag">IN PROGRESS</span></article><article><span className="timeline-date">NEXT</span><div><span className="timeline-dot"/><h3>More ideas. Better experiences.</h3><p>Continuing to learn, collaborate and turn meaningful problems into useful digital products.</p></div><span className="timeline-tag">UP AHEAD</span></article></div></section>

      <section className="contact-section" id="contact"><div className="shell"><span className="eyebrow">06 — HAVE A GOOD ONE IN MIND?</span><h2>LET&apos;S MAKE<br/><em>IT HAPPEN.</em></h2><div className="contact-bottom"><p>Have a project, an idea, or a challenge worth solving? I&apos;d love to hear about it.</p><button className="contact-email" onClick={copyEmail}>{copied ? "EMAIL COPIED ✓" : "COPY EMAIL ADDRESS"} <ArrowUpRight size={18}/></button><a className="contact-whatsapp" href="https://wa.me/256760931821" target="_blank" rel="noreferrer">MESSAGE ON WHATSAPP <ArrowUpRight size={18}/></a></div></div></section>

      <footer className="footer shell"><a className="footer-brand" href="#top">CAESAR<span>.</span></a><span>DESIGNED WITH INTENTION · © 2026</span><div className="socials"><a href="https://github.com/caesarsydney7-crypto" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="mailto:caesarsydney7@gmail.com" aria-label="Email"><Mail/></a><a href="https://www.instagram.com/its_czar_/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a><a href="https://wa.me/256760931821" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a></div><a className="back-top" href="#top">BACK TO TOP <MoveUpRight size={14}/></a></footer>
    </main>
  );
}

