import { Github, Mail, Phone } from "lucide-react"
import type { CSSProperties, ReactNode } from "react"
import { Link } from "@/components/ui/link"
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon"
import { CONTACT } from "@/components/landing/data"

const METHODS: { label: string; value: string; href: string; icon: ReactNode; external?: boolean }[] = [
	{ label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref, icon: <Phone className="size-5" /> },
	{
		label: "WhatsApp",
		value: CONTACT.phone,
		href: CONTACT.whatsappHref,
		icon: <WhatsAppIcon />,
		external: true,
	},
	{ label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: <Mail className="size-5" /> },
	{
		label: "GitHub",
		value: `@${CONTACT.github}`,
		href: CONTACT.githubHref,
		icon: <Github className="size-5" />,
		external: true,
	},
]

export function ContactSection() {
	return (
		<section
			id="contact"
			className="scroll-mt-10 px-6 py-24 lg:px-8 lg:py-32">
			<div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
				{/* Start a project */}
				<div
					data-reveal
					className="flex min-w-0 flex-col justify-between rounded-[2rem] bg-foreground p-10 text-background sm:p-14">
					<div>
						<p className="mb-4 text-sm font-semibold tracking-widest text-background/60 uppercase">
							Get in touch
						</p>
						<h2 className="mb-6 text-[clamp(36px,4.5vw,60px)] leading-[1.05] font-medium tracking-tight text-balance text-background">
							Let&apos;s work together.
						</h2>
						<p className="mb-10 max-w-md text-lg leading-relaxed text-background/70">
							Hiring for a role, or have a project in mind? Send me an email and
							I&apos;ll get back to you.
						</p>
					</div>
					<Link
						variant="outline"
						size="lg"
						href={`mailto:${CONTACT.email}?subject=Hello`}
						className="normal-case self-start text-foreground">
						Email {CONTACT.email}
					</Link>
				</div>

				<div
					data-reveal
					style={{ "--reveal-delay": "0.1s" } as CSSProperties}
					className="flex min-w-0 flex-col gap-6">
					{/* Lead developer */}
					<div className="rounded-[2rem] border border-border bg-card p-8">
						<div className="mb-4 flex items-center gap-4">
							<div className="flex size-14 items-center justify-center rounded-2xl bg-foreground text-lg font-medium text-background">
								AG
							</div>
							<div>
								<h3 className="text-xl font-medium text-foreground">Alphaxard Gacuuru</h3>
								<p className="text-muted-foreground">Lead Developer & Founder</p>
							</div>
						</div>
						<p className="leading-relaxed text-muted-foreground">
							I build software for businesses in Kenya, the UAE and the US, and every app
							in the Black family.
						</p>
					</div>

					{/* Contact methods */}
					<ul className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
						{METHODS.map((method) => (
							<li key={method.label}>
								<Link
									variant="unstyled"
									href={method.href}
									target={method.external ? "_blank" : undefined}
									className="group flex h-full items-center gap-4 rounded-3xl border border-border bg-card p-6 no-underline transition-colors hover:bg-accent">
									<span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-foreground/10 text-foreground">
										{method.icon}
									</span>
									<span className="min-w-0">
										<span className="block text-sm text-muted-foreground">{method.label}</span>
										<span className="block font-medium [overflow-wrap:anywhere] text-foreground">
											{method.value}
										</span>
									</span>
								</Link>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	)
}
