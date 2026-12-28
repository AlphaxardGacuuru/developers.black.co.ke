import type { CSSProperties } from "react"
import ApplicationLogo from "@/components/ApplicationLogo"
import { Link } from "@/components/ui/link"
import { FEATURED_PROJECTS, MORE_PROJECTS } from "@/components/landing/data"
import { ProjectIcon } from "@/components/landing/product-tile"

const HERO_WORD = "Developers"

export function Hero() {
	return (
		<section className="relative isolate flex min-h-[88vh] items-center overflow-hidden px-6 pt-28 pb-20 lg:px-8">
			<div
				aria-hidden="true"
				className="landing-pattern landing-pattern-dots"
			/>

			{/* Big background word */}
			<div
				aria-hidden="true"
				data-hero-word
				className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[clamp(90px,17vw,300px)] leading-none font-bold tracking-tighter whitespace-nowrap text-foreground/[0.04] select-none">
				{HERO_WORD.split("").map((letter, index) => (
					<span
						key={index}
						className="landing-hero-letter"
						style={{ "--i": index } as CSSProperties}>
						{letter}
					</span>
				))}
			</div>

			<div className="mx-auto flex max-w-5xl flex-col items-center text-center">
				<div className="mb-10 text-foreground opacity-90 [&_svg]:h-auto [&_svg]:w-56 sm:[&_svg]:w-72">
					<ApplicationLogo />
				</div>

				<h1 className="mb-6 text-[clamp(40px,6.5vw,84px)] leading-[1.02] font-medium tracking-tight text-balance text-foreground">
					I build the software businesses run on.
				</h1>

				<p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
					I&apos;m Alphaxard Gacuuru, a full-stack developer. I&apos;ve built warehouse,
					HR and lending systems, government platforms and customer apps for companies
					in Kenya, the UAE and the US.
				</p>

				<div className="mb-14 flex flex-wrap justify-center gap-3">
					<Link
						variant="outline"
						size="lg"
						className="normal-case"
						href="#contact">
						Get in touch
					</Link>
					<Link
						variant="outline"
						size="lg"
						className="normal-case"
						href="#work">
						See my work
					</Link>
				</div>

				{/* Clients */}
				<p className="mb-5 text-sm text-muted-foreground">
					HR software used by IKEA, Hitachi and Chanel in the UAE, and more:
				</p>
				<ul className="flex flex-wrap justify-center gap-3">
					{[...FEATURED_PROJECTS, ...MORE_PROJECTS].map((project) => (
						<li
							key={project.id}
							className="group relative">
							<a
								href={`#${project.id}`}
								className="block transition-transform duration-300 hover:-translate-y-1.5 hover:scale-110">
								<ProjectIcon
									project={project}
									className="size-12"
								/>
								<span className="pointer-events-none absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-opacity group-hover:opacity-100">
									{project.name}
								</span>
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}
