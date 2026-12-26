import {
	Component,
	lazy,
	Suspense,
	useState,
	useRef,
	useEffect,
	type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import { motion, useReducedMotion } from "framer-motion";
import {
	ArrowUpRight,
	ArrowRight,
	Download,
	Github,
	Linkedin,
	Menu,
	X,
	Moon,
	Sun,
	CodeXml,
	Layers,
	BrainCircuit,
	ChartColumn,
	MessagesSquare,
	MapPin,
	Orbit,
	Shield,
	Route,
	Files,
} from "lucide-react";
import {
	profile as p,
	services,
	skills,
	experience,
	certificates,
	projects,
	processSteps,
	packages,
	faq,
} from "./content";
import Contact, { mail } from "./Contact";
import "@fontsource-variable/plus-jakarta-sans";
import "./style.css";
const Knot = lazy(() => import("./Knot"));
const fallback = <Orbit size={82} />;
class Safe extends Component<{ children: ReactNode }> {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	render() {
		return this.state.failed ? fallback : this.props.children;
	}
}
const nav = [
	"Home",
	"Services",
	"Projects",
	"About",
	"Skills",
	"Experience",
	"Contact",
];
function Photo() {
	const [error, set] = useState(false);
	return error ? (
		<strong>GB</strong>
	) : (
		<img src={p.photo} alt={p.name} onError={() => set(true)} />
	);
}
function Social() {
	return (
		<div className="row social">
			<a href={p.github} aria-label="GitHub">
				<Github />
			</a>
			<a href={p.linkedin} aria-label="LinkedIn">
				<Linkedin />
			</a>
			<a href={p.resume} download>
				<Download size={17} /> Download Resume
			</a>
		</div>
	);
}
function Gallery() {
	const [filter, change] = useState("All"),
		[item, set] = useState(projects[0]);
	const dialog = useRef<HTMLDialogElement>(null);
	return (
		<section id="Projects">
			<small>Portfolio</small>
			<h2>Selected work</h2>
			<div className="row wrap">
				{["All", ...new Set(projects.map((x) => x.category))].map((x) => (
					<button
						type="button"
						key={x}
						aria-pressed={x === filter}
						onClick={() => change(x)}
					>
						{x}
					</button>
				))}
			</div>
			<div className="cards">
				{projects.map((x, i) => {
					const Icon = [Orbit, Files, ChartColumn, Shield, Route][i] || CodeXml;
					return filter === "All" || filter === x.category ? (
						<article key={x.title}>
							{x.image ? (
								<img src={x.image} alt={x.title} />
							) : (
								<div aria-hidden="true" className={`art a${i}`}>
									<Icon size={85} strokeWidth={1.25} />
								</div>
							)}
							<small>{x.category}</small>
							<h3>{x.title}</h3>
							<p>{x.problem}</p>
							<button
								type="button"
								onClick={() => {
									set(x);
									dialog.current?.showModal();
								}}
							>
								View Project <ArrowUpRight />
							</button>
						</article>
					) : null;
				})}
			</div>
			<dialog aria-labelledby="title" ref={dialog}>
				<button
					type="button"
					className="float-right"
					aria-label="Close"
					onClick={() => dialog.current?.close()}
				>
					<X />
				</button>
				<small>{item.status}</small>
				<h3 id="title">{item.title}</h3>
				<p>{item.problem}</p>
				<p>{item.solution}</p>
				{item.contribution && <p>{item.contribution}</p>}
				<b>{item.stack}</b>
				{item.repo && (
					<a className="btn" href={item.repo}>
						GitHub ↗
					</a>
				)}
				{item.demo && <a href={item.demo}>Live demo</a>}
			</dialog>
		</section>
	);
}
function App() {
	const [dark, toggle] = useState(() => localStorage.theme === "dark"),
		[open, menu] = useState(false),
		[active, select] = useState("Home"),
		[choice, pick] = useState({ name: "" }),
		[skill, focus] = useState("Languages");
	const reduce = useReducedMotion(),
		[webgl, enable] = useState(false);
	useEffect(() => {
		try {
			enable(!!document.createElement("canvas").getContext("webgl2"));
		} catch {}
		const closeMenu = (event: KeyboardEvent) => {
			if (event.key === "Escape") menu(false);
		};
		window.addEventListener("keydown", closeMenu);
		const scroll = () =>
			select(
				nav
					.filter(
						(n) =>
							(document.getElementById(n)?.getBoundingClientRect().top ?? 999) <
							170,
					)
					.pop() || "Home",
			);
		window.addEventListener("scroll", scroll);
		scroll();
		return () => {
			window.removeEventListener("scroll", scroll);
			window.removeEventListener("keydown", closeMenu);
		};
	}, []);
	const contactTarget = "#Contact";
	function cta(label: string, name = "", style = "btn") {
		return (
			<a
				href={contactTarget}
				className={style}
				onClick={() => {
					if (name) pick({ name });
					menu(false);
				}}
			>
				{label}
				<ArrowUpRight size={18} />
			</a>
		);
	}
	return (
		<div className={dark ? "night" : ""}>
			<header>
				<div className="bar row">
					<a href="#Home" className="brand">
						<img alt="" src="/mark.svg" />
						{p.name}
						<span>.</span>
					</a>
					<nav className={open ? "show" : ""}>
						{nav.map((n) => (
							<a
								key={n}
								href={`#${n}`}
								aria-current={n === active ? "location" : undefined}
								onClick={() => menu(false)}
							>
								{n}
							</a>
						))}
					</nav>
					<button
						type="button"
						aria-label="Toggle theme"
						onClick={() => {
							localStorage.theme = dark ? "light" : "dark";
							toggle(!dark);
						}}
					>
						{dark ? <Sun /> : <Moon />}
					</button>
					{cta("Hire Me")}
					<button
						type="button"
						className="hamb"
						aria-label="Menu"
						aria-expanded={open}
						onClick={() => menu(!open)}
					>
						{open ? <X /> : <Menu />}
					</button>
				</div>
			</header>
			<main>
				<div className="wash">
					<section id="Home">
						<div>
							<div className="badge">
								<i />
								{p.available ? "Available for projects" : p.role}
							</div>
							<h1>
								Turning ideas
								<br />
								into{" "}
								<em>
									intelligent
									<br />
									digital products.
								</em>
							</h1>
							<p>
								I’m <b>{p.name}</b>, an AI/ML engineering student and full-stack
								developer building websites, intelligent applications and
								data-driven solutions.
							</p>
							<div className="row wrap">
								{cta("Start a Project")}
								<a className="btn outline" href="#Projects">
									Explore My Work <ArrowRight size={18} />
								</a>
							</div>
							<Social />
						</div>
						<div className="visual">
							<div className="ring" />
							<div className="portrait">
								<Photo />
							</div>
							<div className="tag top">
								<CodeXml /> Full-Stack
							</div>
							<div className="tag bottom">
								<BrainCircuit /> AI / ML
							</div>
							<div className="knot" aria-hidden="true">
								<Safe>
									{webgl && !reduce ? (
										<Suspense fallback={fallback}>
											<Knot />
										</Suspense>
									) : (
										fallback
									)}
								</Safe>
							</div>
						</div>
					</section>
				</div>
				<section id="Services">
					<small>Services</small>
					<h2>What I can build for you</h2>
					<p>
						Availability depends on your requirements and how they fit my
						skills.
					</p>
					<div className="cards">
						{services.map(([s, d, list], i) => {
							const Icon = [
								CodeXml,
								Layers,
								BrainCircuit,
								ChartColumn,
								MessagesSquare,
							][i];
							return (
								<motion.article whileHover={reduce ? {} : { y: -4 }} key={s}>
									<Icon />
									<h3>{s}</h3>
									<p>{d}</p>
									<p>{list}</p>
									{cta("Discuss Your Project", s, "link")}
								</motion.article>
							);
						})}
					</div>
				</section>
				<Gallery />
				<section id="About" className="split">
					<div>
						<small>About me</small>
						<h2>{p.name}</h2>
						<div className="mini row">
							<Photo />
							<MapPin size={18} /> Chennai, India
						</div>
						<p>{p.about}</p>
						<Social />
					</div>
					<div>
						<h3>Why work with me?</h3>
						<p>
							I share progress early so you can see what works and tell me what
							needs to change. I pay attention to small screens, keyboard
							navigation and the details that make an interface easy to use.
						</p>
						<p>
							I keep code readable, document decisions and learn from feedback
							so the next change is easier.
						</p>
					</div>
				</section>
				<section id="Skills">
					<small>Technical skills</small>
					<h2>My toolkit</h2>
					<div className="row wrap">
						{Object.keys(skills).map((s) => (
							<button
								type="button"
								aria-pressed={skill === s}
								key={s}
								onClick={() => focus(s)}
							>
								{s}
							</button>
						))}
					</div>
					<h3 className="row" aria-live="polite">
						<Orbit />
						{skills[skill as keyof typeof skills]}
					</h3>
				</section>
				<section id="Experience">
					<small>Background</small>
					<h2>Experience & education</h2>
					<div className="cards">
						{experience.map(([r, c, d]) => (
							<article key={r}>
								<h3>{r}</h3>
								{c}
								<p>{d}</p>
							</article>
						))}
						<article>
							<h3>Education</h3>
							{p.education}
						</article>
					</div>
					<h3>Certifications</h3>
					{certificates.map((c) => (
						<p key={c}>{c}</p>
					))}
				</section>
				<section>
					<small>Process</small>
					<h2>From idea to delivery</h2>
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						{processSteps.map(([s, d], i) => (
							<div key={s}>
								<small>0{i + 1}</small>
								<h3>{s}</h3>
								<p>{d}</p>
							</div>
						))}
					</div>
					{cta("Let’s Discuss Your Idea")}
				</section>
				<section>
					<small>Packages</small>
					<h2>Choose a starting point</h2>
					<div className="cards">
						{packages.map(([s, d]) => (
							<article key={s}>
								<h3>{s}</h3>
								<p>{d}</p>
								<p>
									Revision rounds agreed before starting. Optional maintenance
									by arrangement.
								</p>
								{cta("Request a Quote", s)}
							</article>
						))}
					</div>
					<p>Final pricing depends on scope, integrations and timeline.</p>
				</section>
				<section>
					<small>FAQ</small>
					<h2>Common questions</h2>
					{faq.map(([q, a]) => (
						<details key={q}>
							<summary>{q}</summary>
							<p>{a}</p>
						</details>
					))}
				</section>
				<Contact choice={choice.name} key={choice.name} />
			</main>
			<footer className="row wrap">
				<b>© {p.name}</b>
				<a href={mail}>{p.email}</a>
				<Social />
			</footer>
		</div>
	);
}
const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
