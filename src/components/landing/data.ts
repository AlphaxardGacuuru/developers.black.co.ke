export type Tone = "light" | "dark"

export type Brand = {
	/** Tile background, taken from the product's icon */
	bg: string
	/** Whether the text on the tile is light or dark */
	tone: Tone
	accent?: string
}

export type Project = {
	id: string
	name: string
	/** Left out for work that isn't public */
	href?: string
	icon: string
	sector: string
	title: string
	text?: string
	stack: string[]
	brand: Brand
	/** Client icons with transparent corners sit on a white plate */
	plate?: boolean
}

export type Service = {
	id: string
	title: string
	text: string
	examples?: string[]
	size?: "featured" | "wide"
}

export const STACK = [
	"Laravel",
	"React",
	"Inertia",
	"TypeScript",
	"Next.js",
	"Nuxt",
	"Vue",
	"Angular",
	"Alpine.js",
	"Node.js",
	"Express",
	"Elixir Phoenix",
	"Tailwind",
	"shadcn/ui",
	"Bootstrap",
	"MySQL",
	"Postgres",
	"MongoDB",
	"Laravel Reverb",
	"Laravel Horizon",
	"Laravel AI",
	"M-Pesa",
]

export const SERVICES: Service[] = [
	{
		id: "business-systems",
		title: "ERPs, CRMs and HR systems",
		text: "Software that runs the whole company: staff, clients, projects, invoices and reports, in one place.",
		examples: ["Nathan Digital", "Marcus Miles", "Bulk Agencies"],
		size: "featured",
	},
	{
		id: "payments",
		title: "M-Pesa built in",
		text: "Collections, payouts and reconciliation through M-Pesa and Kopokopo, plus lending and invoicing flows.",
	},
	{
		id: "ai",
		title: "AI that does real work",
		text: "Cover letters written for each job, receipts read and sorted, dashboards explained in plain English.",
	},
	{
		id: "platforms",
		title: "Portals and platforms",
		text: "Government onboarding, online learning and multi-country NGO reporting.",
		examples: ["eCitizen", "Online Uni Worldwide", "Amahoro Coalition"],
		size: "wide",
	},
	{
		id: "installable",
		title: "Apps that install",
		text: "Web apps that install on Android and iPhone and send push notifications, with no app store in the way.",
	},
	{
		id: "realtime",
		title: "Live updates",
		text: "Chat, order screens and notifications that update the moment something happens.",
	},
]

export const FEATURED_PROJECTS: Project[] = [
	{
		id: "ecitizen",
		name: "eCitizen Onboarding",
		href: "https://onboarding.ecitizen.go.ke",
		icon: "/ecitizen-onboarding/android-chrome-512x512.png",
		sector: "Government · Kenya",
		title: "Bringing government services onto eCitizen.",
		text: "The onboarding platform for digitising government services on eCitizen, Kenya's government services portal.",
		stack: ["Elixir Phoenix", "Postgres", "Bootstrap"],
		brand: { bg: "#0f7a35", tone: "light", accent: "#ffd84d" },
	},
	{
		id: "nathan-digital",
		name: "Nathan Digital",
		href: "https://ikea.nathanhr.com",
		icon: "/nathan-digital/android-chrome-512x512.png",
		sector: "HR software · UAE",
		title: "HR for IKEA, Hitachi and Chanel in the UAE.",
		text: "A human resource management system for Nathan Digital, the leading HR solutions provider in the UAE, used by companies such as IKEA, Hitachi and Chanel.",
		stack: ["Nuxt", "Express", "MongoDB", "Bootstrap"],
		brand: { bg: "#1a6e9e", tone: "light", accent: "#9fd8f5" },
	},
	{
		id: "greenspoon",
		name: "Greenspoon",
		icon: "/greenspoon/logo.png",
		sector: "Online grocery · Kenya",
		title: "The warehouse behind every order.",
		text: "I helped build, and now maintain, the warehouse management system at Greenspoon, from receiving stock to picking customer orders.",
		stack: [],
		brand: { bg: "#008800", tone: "light", accent: "#b8f0a8" },
		plate: true,
	},
	{
		id: "paysoko",
		name: "PaySoko Finance",
		href: "https://demo.paysokofinance.com",
		icon: "/paysoko/android-chrome-512x512.png",
		sector: "Lending software · US",
		title: "Lending, from application to payout.",
		text: "A lending management system for US Community Development Financial Institutions, automating the full credit lifecycle from origination to secure fund disbursement.",
		stack: ["Laravel", "MySQL", "Bootstrap"],
		brand: { bg: "#f06060", tone: "dark", accent: "#0b3bd6" },
		plate: true,
	},
	{
		id: "amahoro",
		name: "Amahoro Coalition",
		href: "https://mis.amahorocoalition.com",
		icon: "/amahoro/android-chrome-512x512.png",
		sector: "NGO · Refugee inclusion",
		title: "Impact tracking across countries.",
		text: "A management information system for the Amahoro Coalition, an NGO focused on refugee inclusion, that automates multi-country programme tracking and impact reporting.",
		stack: ["Vue", "Laravel", "MySQL", "Bootstrap"],
		brand: { bg: "#1c1c78", tone: "light", accent: "#b8b8f0" },
	},
	{
		id: "marcus-miles",
		name: "Marcus Miles",
		href: "https://admin.marcusmiles.co.ke/#/admin/dashboard",
		icon: "/marcus-miles/android-chrome-512x512.png",
		sector: "Construction & design",
		title: "One system for the whole firm.",
		text: "An ERP, CRM and HR system for a construction and design consultancy.",
		stack: ["React", "Laravel", "MySQL", "Bootstrap"],
		brand: { bg: "#ececec", tone: "dark" },
	},
]

export const MORE_PROJECTS: Project[] = [
	{
		id: "bulk-agencies",
		name: "Bulk Agencies",
		href: "https://www.bulkagencies.co.ke",
		icon: "/bulk-agencies/android-chrome-512x512.png",
		sector: "Logistics",
		title: "ERP and CRM for a logistics company.",
		stack: ["React", "Laravel", "MySQL"],
		brand: { bg: "#3a3a3a", tone: "light" },
		plate: true,
	},
	{
		id: "online-uni-worldwide",
		name: "Online Uni Worldwide",
		href: "https://www.onlineuniworldwide.com",
		icon: "/online-uni-worldwide/android-chrome-512x512.png",
		sector: "Education",
		title: "A learning platform for an online university.",
		stack: ["React", "Laravel", "MySQL"],
		brand: { bg: "#2f9ccc", tone: "dark" },
		plate: true,
	},
	{
		id: "the-public-home",
		name: "The Public Home",
		href: "https://www.thepublichome.com",
		icon: "/the-public-home/android-chrome-512x512.png",
		sector: "E-commerce",
		title: "An online store and social network.",
		stack: ["React", "Laravel", "MySQL"],
		brand: { bg: "#202020", tone: "light", accent: "#b0a080" },
	},
]

const BLACK_STACK = ["Laravel", "React", "Inertia", "Tailwind", "shadcn/ui"]

export const BLACK_APPS: Project[] = [
	{
		id: "black-mail",
		name: "Black Mail",
		href: "https://mail.black.co.ke",
		icon: "/black-mail/android-chrome-512x512.png",
		sector: "Careers · AI",
		title: "Job applications, done for you.",
		text: "Finds jobs that fit your CV every day, writes a cover letter for each one and sends it from your own email address.",
		stack: [...BLACK_STACK, "Laravel AI"],
		brand: { bg: "#003030", tone: "light", accent: "#80f0d0" },
	},
	{
		id: "black-pepper",
		name: "Black Pepper",
		href: "https://pepper.black.co.ke",
		icon: "/black-pepper/android-chrome-512x512.png",
		sector: "Food ordering",
		title: "Your kitchen, taking orders online.",
		text: "Customers order from their phones with no app or account, and pay by M-Pesa or cash.",
		stack: [...BLACK_STACK, "Laravel Reverb"],
		brand: { bg: "#f06020", tone: "dark" },
	},
	{
		id: "black-lotus",
		name: "Black Lotus",
		href: "https://lotus.black.co.ke",
		icon: "/black-lotus/android-chrome-512x512.png",
		sector: "Salon & spa bookings",
		title: "Bookings for salons and spas.",
		text: "Customers book massages, facials, nails and hair at the business or at home, get reminders, and pay by M-Pesa or cash.",
		stack: [...BLACK_STACK, "Laravel Reverb", "M-Pesa"],
		brand: { bg: "#ff4696", tone: "dark" },
	},
	{
		id: "black-music",
		name: "Black Music",
		href: "https://music.black.co.ke",
		icon: "/black-music/android-chrome-512x512.png",
		sector: "Music · Social",
		title: "Post your music. Get paid.",
		text: "A music store and social network where artists sell their songs and videos to fans.",
		stack: [...BLACK_STACK, "M-Pesa"],
		brand: { bg: "#ffd700", tone: "dark" },
	},
	{
		id: "black-money",
		name: "Black Money",
		href: "https://money.black.co.ke",
		icon: "/black-money/android-chrome-512x512.png",
		sector: "Personal finance · AI",
		title: "See where every shilling goes.",
		text: "Reads your transaction SMS and receipts and sorts your spending into categories.",
		stack: [...BLACK_STACK, "Laravel AI"],
		brand: { bg: "#c0f030", tone: "dark" },
	},
	{
		id: "black-property",
		name: "Black Property",
		href: "https://property.black.co.ke",
		icon: "/black-property/android-chrome-512x512.png",
		sector: "Property management",
		title: "Rent, invoiced and collected.",
		text: "Automatic rent and water invoices, M-Pesa payments, a tenant app and monthly rental income tax.",
		stack: [...BLACK_STACK, "M-Pesa"],
		brand: { bg: "#0062cc", tone: "light" },
	},
	{
		id: "black-photography",
		name: "Black Photography",
		href: "https://photography.black.co.ke",
		icon: "/black-photography/android-chrome-512x512.png",
		sector: "Photography studio",
		title: "Weddings, portraits and events.",
		text: "A studio site for wedding, portrait and event photography, with booking over WhatsApp or a call.",
		stack: ["Next.js", "Laravel", "Tailwind", "shadcn/ui"],
		brand: { bg: "#f0c080", tone: "dark" },
	},
	{
		id: "black-gallery",
		name: "Black Gallery",
		href: "https://gallery.black.co.ke",
		icon: "/black-gallery/android-chrome-512x512.png",
		sector: "Photo competition",
		title: "A weekly photo challenge.",
		text: "Post a photo Monday to Friday. The most-liked photo wins cash, paid straight to M-Pesa.",
		stack: [...BLACK_STACK, "Laravel Reverb"],
		brand: { bg: "#f5f5f5", tone: "dark" },
	},
	{
		id: "black-tree",
		name: "Black Tree",
		href: "https://tree.black.co.ke",
		icon: "/black-tree/android-chrome-512x512.png",
		sector: "Family tree",
		title: "Your family, branch by branch.",
		text: "Map your family by generation and branch, and invite relatives to join with a link.",
		stack: BLACK_STACK,
		brand: { bg: "#204010", tone: "light", accent: "#b6e39a" },
	},
]

export const CONTACT = {
	email: "al@developers.black.co.ke",
	phone: "0700 364 446",
	phoneHref: "tel:+254700364446",
	whatsappHref: "https://wa.me/254700364446",
	github: "AlphaxardGacuuru",
	githubHref: "https://github.com/AlphaxardGacuuru",
}
