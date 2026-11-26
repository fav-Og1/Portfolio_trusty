import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Cable, Check, Code2, Globe2,
  Mail, Menu, MessageCircle, PenTool, Phone, Server, Smartphone, Workflow, X,
} from "lucide-react";
import logo from "./assets//images/logo.png";


const email = "favourchingbawon@gmail.com";
const phone = "07079593634";
const whatsappPhone = `234${phone.slice(1)}`;
const whatsappMessage = "Hello Trusty Tech, I found your website and would like to discuss a project.";

const projects = [
  { name: "3rdParty", category: "Conversational Commerce Platform", description: "A commerce platform designed to help businesses sell and manage customer interactions through messaging channels.", stack: ["React", "TypeScript", "Fastify", "PostgreSQL", "Prisma", "Docker", "WebSockets", "WhatsApp / Telegram", "Payments"], type: "Commerce platform" },
  { name: "Skileman", category: "Social Jobbing Platform", description: "A social platform connecting people around jobs, services, bookings and digital interactions.", stack: ["React", "React Native", "Node.js", "MongoDB"], type: "Web platform", href: "https://skileman1.netlify.app" },
  { name: "Examothon", category: "University Exam Preparation Platform", description: "A digital exam preparation platform focused on university students, structured academic content and past examination resources.", stack: ["React", "TypeScript", "Node.js", "OpenAPI", "IndexedDB"], type: "Learning platform" },
  { name: "WhatsApp CRM", category: "Customer Relationship Management", description: "A customer relationship platform built around WhatsApp communication and business workflows.", stack: ["React", "Node.js", "MongoDB", "WhatsApp Cloud API"], type: "Business system", href: "https://wasapcrm.netlify.app/" },
  { name: "Yeerlo", category: "Event Ticketing Platform", description: "A digital platform for event organization, ticketing and attendee experiences.", stack: ["React", "Node.js", "MongoDB"], type: "Event platform", href: "https://www.yeerlo.com" },
  { name: "PulaSpace", category: "Business Platform", description: "A business platform built with React and Node.js.", stack: ["React", "Node.js"], type: "Web platform", href: "https://pulaspace.com/" },
  { name: "Moonshot", category: "Corporate Marketing Website", description: "A corporate website presenting a brand and its work through a focused digital experience.", stack: ["React", "Tailwind CSS"], type: "Marketing website", href: "https://moonshot.techcabal.com/" },
];

const services = [
  { icon: Globe2, name: "Web development", text: "Modern websites, platforms and web applications built for real business needs." },
  { icon: Smartphone, name: "Mobile development", text: "Cross-platform mobile experiences designed for the people who use them." },
  { icon: Server, name: "Backend engineering", text: "APIs, databases, authentication, business logic and dependable services." },
  { icon: Workflow, name: "Business systems", text: "CRM, commerce, workflow and internal platforms that support daily operations." },
  { icon: Cable, name: "Integrations & automation", text: "Payment, messaging and third-party integrations that connect existing tools." },
  { icon: PenTool, name: "UI/UX & product design", text: "Clear interfaces and product experiences built around usability." },
];

const approach = [
  ["01", "Understand", "We understand the business problem before choosing the technology."],
  ["02", "Design", "We define the product experience and system architecture."],
  ["03", "Build", "We engineer the product using modern development practices."],
  ["04", "Integrate", "We connect the product to the services and systems it needs."],
  ["05", "Launch", "We move the product toward production and continued improvement."],
];

const technology = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "React Native", "Tailwind CSS", "HTML", "CSS"],
  Backend: ["Node.js", "Fastify", "Express", "PostgreSQL", "MongoDB", "Prisma", "Firebase", "Appwrite"],
  "Infrastructure & tools": ["Docker", "Git", "Cloudinary", "REST APIs", "WebSockets", "External API integrations", "WhatsApp Cloud API"],
};

const reasons = [
  ["Modern engineering", "We use current tools and architecture patterns to build maintainable software."],
  ["Product thinking", "We focus on the business problem, not just the interface."],
  ["Scalable foundations", "Systems are designed to grow beyond the first version."],
  ["Integration ready", "We build software that connects with the services businesses already use."],
  ["Clear communication", "Technical decisions are explained clearly throughout the project."],
  ["Built for the real world", "We care about reliability, usability, deployment and long-term maintenance."],
];

const team = [
  ["Ogbonda Favour", "Lead Frontend Engineer"],
  ["Emmanuel Nwosu", "Lead Backend Engineer"],
  ["Igbokwe Ikechukwu", "Lead Designer"],
];

function Brand() {
  return <a className="brand" href="#home" aria-label="Trusty Tech home">
    <img className="brand-mark" src={logo} alt="Trusty Tech logo" />
    <span>TRUSTY TECH</span>
  </a>;
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="section-label"><span />{children}</p>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Work", "work"], ["Services", "services"], ["About", "about"], ["Contact", "contact"]];
  return <header className="site-header"><div className="container nav-wrap"><Brand />
    <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
      {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
    </nav>
    <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>;
}

function Hero() {
  return <section id="home" className="hero"><div className="container hero-inner">
    <div className="hero-copy"><SectionLabel>Software development company · Nigeria</SectionLabel>
      <h1>We build digital products for businesses that want to <span>move forward.</span></h1>
      <p className="hero-lede">Digital products, platforms and business systems engineered for real-world use.</p>
      <p className="hero-detail">We design and engineer web platforms, mobile applications and business systems from idea to production.</p>
      <div className="hero-actions"><a className="button button-dark" href="#contact">Start a project <ArrowUpRight size={16} /></a><a className="text-link" href="#work">View our work <ArrowDown size={15} /></a></div>
    </div>
    <div className="hero-aside" aria-label="Product engineering capabilities"><div className="system-visual"><div className="system-top"><span>TRUSTY / ENGINEERING</span><span>01—05</span></div><div className="system-core"><div className="core-symbol"><Code2 size={28} strokeWidth={1.5} /></div><span>From idea<br />to production</span></div><div className="system-branches"><div><Globe2 /><span>Digital products</span></div><div><Server /><span>Business systems</span></div><div><Cable /><span>Connected services</span></div></div></div><p className="visual-caption">Thoughtful products. Reliable engineering.</p></div>
  </div><div className="container credibility"><span className="credibility-title">TRUSTY TECH</span><span>CAC registered business</span><span>Nigeria</span><span>Web · Mobile · Backend · Systems</span></div></section>;
}

function SelectedWork() {
  const [featured, ...rest] = projects;
  return <section id="work" className="section work-section"><div className="container"><div className="section-heading work-heading"><div><SectionLabel>Selected work</SectionLabel><h2>Software built for<br />the way business moves.</h2></div><p>A selection of platforms and digital experiences built across commerce, education, events and business operations.</p></div>
    <article className="featured-project"><div className="featured-art"><div className="art-header"><span>01 / COMMERCE</span><span>TRUSTY TECH</span></div><div className="art-title">3rd<span>Party</span></div><div className="art-flow"><span>Business</span><i></i><span>Messaging</span><i></i><span>Commerce</span></div><div className="art-footer"><span>Conversational commerce infrastructure</span><ArrowUpRight /></div></div><div className="featured-info"><SectionLabel>Featured project</SectionLabel><h3>{featured.name}</h3><p className="project-category">{featured.category}</p><p>{featured.description}</p><div className="tag-list">{featured.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="project-type">{featured.type}</span></div></article>
    <div className="project-grid">{rest.map((project, index) => <article className="project-row" key={project.name}><div className="project-index">0{index + 2}</div><div className="project-main"><div className="project-title-line"><h3>{project.name}</h3><span className="project-category">{project.category}</span></div><p>{project.description}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="project-action"><span>{project.type}</span>{project.href ? <a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} live project`}>View project <ArrowUpRight size={16} /></a> : <span className="no-link">Project overview</span>}</div></article>)}</div>
  </div></section>;
}

function Services() {
  return <section id="services" className="section services-section"><div className="container"><div className="section-heading"><div><SectionLabel>What we build</SectionLabel><h2>Technology shaped<br />around real needs.</h2></div><p>From customer-facing products to the systems behind them, we engineer software around real business needs.</p></div><div className="service-list">{services.map(({ icon: Icon, name, text }, index) => <article key={name} className="service-item"><span className="service-number">0{index + 1}</span><Icon className="service-icon" size={22} strokeWidth={1.6} /><div><h3>{name}</h3><p>{text}</p></div><ArrowUpRight className="service-arrow" size={18} /></article>)}</div></div></section>;
}

function Approach() {
  return <section className="section approach-section"><div className="container approach-layout"><div className="approach-intro"><SectionLabel>Our approach</SectionLabel><h2>Good software<br />starts with the<br />right questions.</h2><p>Clear thinking at every stage helps turn business needs into software people can rely on.</p></div><div className="approach-list">{approach.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><Check size={17} /></article>)}</div></div></section>;
}

function About() {
  return <section id="about" className="section about-section"><div className="container about-layout"><div><SectionLabel>About Trusty Tech</SectionLabel><h2>Software should solve problems, not create more of them.</h2></div><div className="about-copy"><p>Trusty Tech combines frontend and backend engineering, mobile development, product development, integrations, automation, UI/UX and business systems to build software around the way an organization works.</p><p>We bring business context into technical decisions, so the product that ships is useful to the people who depend on it.</p><div className="registration"><div className="registration-icon"><Check size={17} /></div><div><span>Company status</span><strong>CAC registered</strong><p>Trusty Tech is a fully registered business in Nigeria.</p></div><ArrowUpRight size={17} /></div></div></div></section>;
}

function Technologies() {
  return <section className="section technology-section"><div className="container"><div className="section-heading"><div><SectionLabel>Technology</SectionLabel><h2>The right tools<br />for the job.</h2></div><p>Our stack reflects the products and systems represented in our work.</p></div><div className="technology-groups">{Object.entries(technology).map(([group, items]) => <div className="technology-row" key={group}><h3>{group}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div></div></section>;
}

function WhyUs() {
  return <section className="section why-section"><div className="container"><div className="section-heading"><div><SectionLabel>Why Trusty Tech</SectionLabel><h2>Engineering with<br />the bigger picture in mind.</h2></div></div><div className="why-grid">{reasons.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

function Team() {
  return <section id="team" className="section team-section"><div className="container team-layout"><div><SectionLabel>People behind the work</SectionLabel><h2>Real engineers.<br />Working together.</h2></div><div className="team-list">{team.map(([name, role], index) => <article key={name}><span>0{index + 1}</span><div><h3>{name}</h3><p>{role}</p></div><ArrowUpRight size={17} /></article>)}</div></div></section>;
}

function Contact() {
  return <section id="contact" className="contact-section"><div className="container contact-layout"><div><SectionLabel>Start a conversation</SectionLabel><h2>Have a product<br />in mind? <span>Let’s build it.</span></h2><p>Tell us what you’re building, what problem you’re solving, and where you want to take it.</p><a className="button button-light" href={`mailto:${email}`}>Start a conversation <ArrowUpRight size={16} /></a></div><div className="contact-details"><a href={`tel:${phone.replace(/\s/g, "")}`}><Phone size={18} /><span><small>Phone</small>{phone}</span><ArrowUpRight size={16} /></a><a href={`mailto:${email}`}><Mail size={18} /><span><small>Email</small>{email}</span><ArrowUpRight size={16} /></a></div></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-main"><div className="footer-about"><Brand /><p>Digital products, platforms and business systems engineered for the real world.</p></div><div className="footer-links"><span>Explore</span><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a href="#team">Team</a></div><div className="footer-links"><span>Contact</span><a href={`mailto:${email}`}>{email}</a><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Trusty Tech</span><span>CAC registered business in Nigeria</span><a href="#home">Back to top <ArrowRight size={14} /></a></div></div></footer>;
}

function WhatsAppButton() {
  return <a
    className="whatsapp-button"
    href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with Trusty Tech on WhatsApp"
  >
    <MessageCircle className="whatsapp-icon" aria-hidden="true" />
    <span className="whatsapp-pulse" aria-hidden="true" />
    <span className="whatsapp-tooltip" aria-hidden="true">Chat on WhatsApp</span>
  </a>;
}

export default function App() {
  return <><Header /><main><Hero /><SelectedWork /><Services /><Approach /><About /><Technologies /><WhyUs /><Team /><Contact /></main><Footer /><WhatsAppButton /></>;
}
