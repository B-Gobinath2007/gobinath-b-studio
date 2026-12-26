export const profile = {
	name: "Gobinath B",
	role: "AI/ML & Full-Stack Developer",
	available: false,
	email: "gopinath2112007@gmail.com",
	phone: "+91 9080135855",
	github: "https://github.com/B-Gobinath2007",
	linkedin: "https://linkedin.com/in/gobinath-b-08a596326",
	resume: "/resume.pdf",
	photo: "/images/profile.webp",
	about:
		"I’m an AI/ML engineering student in Chennai. I start with the task someone needs to finish, sketch the simplest useful interface, then test it with real examples. Right now I’m exploring how retrieval systems and simulations can make complex data easier to use.",
	education:
		"B.E. Artificial Intelligence and Machine Learning · Sri Sairam Institute of Technology · Expected 2028",
	subject: "Freelance Project Inquiry — Gobinath B",
};
export const experience = [
	[
		"AI Intern",
		"Kaashiv InfoTech · Started June 2026",
		"Data preparation and model evaluation.",
	],
	[
		"Full Stack Intern",
		"PK Placement Services Ltd · Jan–Mar 2026",
		"Responsive pages and backend integration.",
	],
];
export const certificates = [
	"Networking Devices and Initial Configuration · Cisco",
	"Generative AI · Udemy",
];
export const skills = {
	Languages: "Python · Java · TypeScript",
	Frontend: "React · HTML · CSS",
	Backend: "Node.js · Express · FastAPI",
	"AI / ML": "PyTorch · NLP · RAG",
	Databases: "MongoDB · MySQL · pgvector",
	Tools: "Docker · Git · Postman",
};
export const services = [
	[
		"Website Development",
		"Give visitors a clear path from first impression to inquiry.",
		"Responsive landing pages, business sites and portfolios",
	],
	[
		"Full-Stack Development",
		"Connect your interface to the data behind it.",
		"Interactive apps, REST APIs and database integration",
	],
	[
		"AI & Machine Learning",
		"Test a prediction idea on a small sample before committing to a full build.",
		"Data preparation, prototype models and web integration",
	],
	[
		"Data Analytics",
		"See what drives changes in your business numbers.",
		"Clean datasets, exploratory analysis, charts and reports",
	],
	[
		"Chatbots & Document Search",
		"Help people find answers inside long documents.",
		"RAG search, chat interfaces and AI API integration",
	],
];
export const packages = [
	["Starter Website", "One responsive landing page with a contact link."],
	[
		"Business Website",
		"A multi-page site with services, navigation and an inquiry form.",
	],
	[
		"Custom Web or AI Prototype",
		"One core workflow with a test interface and handover notes.",
	],
];
export const processSteps = [
	["Discovery", "We identify the user, the problem and the outcome."],
	["Planning", "We agree on features, dates and deliverables."],
	["Development", "I share working versions, test and refine."],
	[
		"Delivery",
		"I walk you through the build, provide notes and deploy if agreed.",
	],
];
export const faq = [
	[
		"What can I hire you for?",
		"Websites, web apps, AI prototypes, document search and data analysis.",
	],
	[
		"How do we define scope?",
		"We list the essential screens, integrations and acceptance criteria before work begins.",
	],
	[
		"How will we communicate?",
		"We agree on an update schedule and use email or scheduled calls.",
	],
	[
		"How long will it take?",
		"I estimate delivery after reviewing the scope, available content and dependencies.",
	],
	[
		"How do I request a quote?",
		"Choose a package or service and send the inquiry draft with your goals and deadline.",
	],
];
type Project = {
	title: string;
	category: string;
	problem: string;
	solution: string;
	stack: string;
	status: string;
	repo?: string;
	demo?: string;
	image?: string;
	contribution?: string;
};
export const projects: Project[] = [
	{
		title: "SwarmRL",
		category: "AI/ML",
		problem:
			"How can a drone team search a disaster zone without duplicating coverage?",
		solution:
			"A grid simulator coordinates up to 50 drones. A MAPPO training pipeline and a WebSocket connection feed a 3D view of the search.",
		stack: "PyTorch · FastAPI · Three.js",
		status: "In progress",
	},
	{
		title: "Genie AI",
		category: "Full-Stack",
		problem:
			"College applicants need answers scattered across admissions documents.",
		solution:
			"The counselor combines keyword and vector retrieval, then streams answers with conversational context.",
		stack: "Python · pgvector · RAG",
		status: "Prototype",
	},
	{
		title: "Hotel Booking Analytics",
		category: "Data Analytics",
		problem: "Which hotel generated the most booking revenue?",
		solution:
			"Across 25 bookings, Madurai led with 193,600, followed by Coimbatore at 162,400 and Chennai at 75,000. Each booking uses nights multiplied by the nightly rate.",
		stack: "Python · pandas",
		status: "Completed",
	},
	{
		title: "Sentinel AI",
		category: "AI/ML",
		problem: "Manual review makes suspicious host events hard to prioritize.",
		solution:
			"A triage agent detects suspicious events, logs them to CSV and triggers webhook alerts.",
		contribution: "I implemented threat scoring and n8n automation.",
		stack: "Python · NLP · n8n",
		status: "Prototype",
		repo: `${profile.github}/sentinel_ai`,
	},
	{
		title: "Location Reminders",
		category: "Full-Stack",
		problem:
			"A time-based reminder can arrive miles from the place you need it.",
		solution: "GPS tracking links reminders to places on a map.",
		contribution:
			"I built the geolocation workflow, sign-in and real-time reminder management.",
		stack: "React · Node.js · MongoDB",
		status: "Prototype",
		repo: `${profile.github}/location-remainder-app`,
	},
];
