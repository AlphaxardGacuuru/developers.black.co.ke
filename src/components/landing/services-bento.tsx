import type { CSSProperties } from "react"
import { Building2, Layers, Radio, Smartphone, Sparkles, Wallet, Globe } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { SERVICES, STACK } from "@/components/landing/data"

const ICONS: Record<string, LucideIcon> = {
	"business-systems": Building2,
	payments: Wallet,
	ai: Sparkles,
	platforms: Globe,
	installable: Smartphone,
	realtime: Radio,
}

// Themed tiles: the featured one is inverted, the rest sit on the card colour
const FEATURED_STYLE = {
	"--tile-bg": "var(--foreground)",
	"--tile-fg": "var(--background)",
} as CSSProperties

const TILE_STYLE = {
	"--tile-bg": "var(--card)",
	"--tile-fg": "var(--foreground)",
} as CSSProperties

export function ServicesBento() {
	return (
		<section
			id="services"
			className="relative isolate scroll-mt-10 border-y border-border/60 bg-muted/50 px-6 py-24 lg:px-8 lg:py-32">
			<div
				aria-hidden="true"
				className="landing-pattern landing-pattern-grid"
			/>

			<div className="mx-auto max-w-7xl">
				<div
					data-reveal
					className="mb-14 max-w-2xl">
					<p className="mb-3 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
						What I build
					</p>
					<h2 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
						Systems that run companies, and apps people use every day.
					</h2>
				</div>

				<div className="grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
					{SERVICES.map((service, index) => {
						const Icon = ICONS[service.id]
						const featured = service.size === "featured"

						return (
							<article
								key={service.id}
								data-tilt={featured ? "6" : "10"}
								data-reveal
								style={{
									...(featured ? FEATURED_STYLE : TILE_STYLE),
									"--reveal-delay": `${(index % 4) * 0.1}s`,
								} as CSSProperties}
								className={cn(
									"flex flex-col rounded-3xl border border-border bg-(--tile-bg) p-7 text-(--tile-fg)",
									featured && "md:col-span-2 lg:row-span-2 lg:p-10",
									service.size === "wide" && "md:col-span-2"
								)}>
								<div
									data-tilt-icon
									className={cn(
										"mb-6 flex size-12 items-center justify-center rounded-2xl bg-(--tile-fg)/10",
										featured && "size-16"
									)}>
									<Icon className={cn("size-6", featured && "size-8")} />
								</div>
								<h3
									className={cn(
										"mb-3 text-xl font-medium text-(--tile-fg)",
										featured && "text-3xl tracking-tight lg:text-4xl"
									)}>
									{service.title}
								</h3>
								<p
									className={cn(
										"text-sm leading-relaxed text-(--tile-fg)/75",
										featured && "max-w-md text-lg"
									)}>
									{service.text}
								</p>
								{service.examples && (
									<ul className="mt-auto flex flex-wrap gap-2 pt-6">
										{service.examples.map((example) => (
											<li
												key={example}
												className="rounded-full bg-(--tile-fg)/10 px-3 py-1 text-xs font-medium text-(--tile-fg)">
												{example}
											</li>
										))}
									</ul>
								)}
							</article>
						)
					})}

					{/* Stack */}
					<article
						data-tilt="6"
						data-reveal
						style={{ ...TILE_STYLE, "--reveal-delay": "0.2s" } as CSSProperties}
						className="flex flex-col rounded-3xl border border-border bg-(--tile-bg) p-7 text-(--tile-fg) md:col-span-2">
						<div className="mb-5 flex items-center gap-3">
							<div
								data-tilt-icon
								className="flex size-12 items-center justify-center rounded-2xl bg-(--tile-fg)/10">
								<Layers className="size-6" />
							</div>
							<h3 className="text-xl font-medium text-(--tile-fg)">My stack</h3>
						</div>
						<ul className="flex flex-wrap gap-2">
							{STACK.map((item) => (
								<li
									key={item}
									className="rounded-full border border-border px-3 py-1 text-xs text-(--tile-fg)">
									{item}
								</li>
							))}
						</ul>
					</article>
				</div>
			</div>
		</section>
	)
}
