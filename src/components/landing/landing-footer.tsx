import Img from "next/image"
import { Link } from "@/components/ui/link"
import { CONTACT, SERVICES } from "@/components/landing/data"

const CONNECT = [
	{ label: "Phone", href: CONTACT.phoneHref },
	{ label: "WhatsApp", href: CONTACT.whatsappHref },
	{ label: "Email", href: `mailto:${CONTACT.email}` },
	{ label: "GitHub", href: CONTACT.githubHref },
]

export function LandingFooter() {
	return (
		<footer className="border-t border-border bg-card">
			<div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
				<div className="grid grid-cols-1 gap-10 md:grid-cols-4">
					<div className="md:col-span-2">
						<div className="mb-6 flex items-center gap-4">
							<Img
								src="/black-developers/android-chrome-512x512.png"
								width={112}
								height={112}
								alt="Black Developers"
								className="size-14 rounded-2xl border border-border bg-white p-1"
							/>
							<div>
								<h3 className="text-xl font-medium text-foreground">Black Developers</h3>
								<p className="text-muted-foreground">The software your business runs on</p>
							</div>
						</div>
						<p className="max-w-md leading-relaxed text-muted-foreground">
							Alphaxard Gacuuru builds business systems and customer apps for companies
							in Kenya, the UAE and the US.
						</p>
					</div>

					<div>
						<h4 className="mb-4 font-medium text-foreground">What I build</h4>
						<ul className="space-y-2 text-muted-foreground">
							{SERVICES.map((service) => (
								<li key={service.id}>
									<a
										href="#services"
										className="transition-colors hover:text-foreground">
										{service.title}
									</a>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4 className="mb-4 font-medium text-foreground">Connect</h4>
						<ul className="space-y-2 text-muted-foreground">
							{CONNECT.map((item) => (
								<li key={item.label}>
									<a
										href={item.href}
										className="transition-colors hover:text-foreground">
										{item.label}
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className="mt-12 border-t border-border pt-8 text-center">
					<p className="text-muted-foreground">
						&copy; {new Date().getFullYear()} Black Developers. All rights reserved. |
						Designed & Developed by Alphaxard Gacuuru
					</p>
					<p className="mt-4 space-x-4 text-sm text-muted-foreground">
						<Link
							variant="unstyled"
							href="/terms"
							className="transition-colors hover:text-foreground">
							Terms of Service
						</Link>
						<Link
							variant="unstyled"
							href="/privacy"
							className="transition-colors hover:text-foreground">
							Privacy Policy
						</Link>
					</p>
				</div>
			</div>
		</footer>
	)
}
