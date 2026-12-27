import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"
import { FEATURED_PROJECTS, MORE_PROJECTS } from "@/components/landing/data"
import { brandStyle, hostname, ProductTile, ProjectIcon, StackChips, TileLink } from "@/components/landing/product-tile"

export function WorkShowcase() {
	return (
		<section
			id="work"
			className="scroll-mt-10 px-6 py-24 lg:px-8 lg:py-32">
			<div className="mx-auto max-w-7xl">
				<div
					data-reveal
					className="mb-14 max-w-2xl">
					<p className="mb-3 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
						Selected work
					</p>
					<h2 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
						Software for governments, lenders, retailers, NGOs and some of the biggest
						brands in the UAE.
					</h2>
				</div>

				{/* Panels stack on top of each other as you scroll. Panels are compact on
				phones so each fits the screen. Screens too short to fit a whole panel
				scroll normally, so nothing gets covered unread */}
				<div className="flex flex-col gap-[8vh] lg:gap-[12vh]">
					{FEATURED_PROJECTS.map((project, index) => (
						<div
							key={project.id}
							className="sticky top-(--panel-top) lg:top-(--panel-top-lg) max-lg:[@media(max-height:520px)]:static lg:[@media(max-height:640px)]:static"
							style={
								{
									"--panel-top": `${64 + index * 8}px`,
									"--panel-top-lg": `${88 + index * 20}px`,
								} as CSSProperties
							}>
							<TileLink
								id={project.id}
								href={project.href}
								data-tilt="3"
								data-reveal
								style={brandStyle(project.brand)}
								className="group grid scroll-mt-24 items-center gap-10 rounded-[2rem] bg-(--tile-bg) p-6 text-(--tile-fg) no-underline shadow-[0_-20px_60px_rgba(0,0,0,0.25)] sm:p-12 lg:min-h-[70vh] lg:grid-cols-[1.3fr_1fr] lg:p-16">
								<div>
									<p className="mb-4 inline-flex rounded-full bg-(--tile-fg)/10 px-3 py-1 text-xs font-semibold tracking-widest text-(--tile-fg) uppercase sm:mb-6">
										{project.sector}
									</p>
									<p className="mb-2 text-base font-medium text-(--tile-muted) sm:mb-3 sm:text-lg">
										{project.name}
									</p>
									<h3 className="mb-4 text-[26px] leading-[1.05] font-medium tracking-tight text-balance text-(--tile-fg) sm:mb-6 sm:text-[clamp(32px,4.4vw,60px)]">
										{project.title}
									</h3>
									<p className="mb-5 max-w-xl text-sm leading-relaxed text-(--tile-muted) sm:mb-8 sm:text-lg">
										{project.text}
									</p>
									<div className="space-y-5 sm:space-y-8">
										<StackChips stack={project.stack} />
										{project.href && (
											<p className="text-base font-medium text-(--tile-fg)">
												Visit {hostname(project.href)}{" "}
												<span
													aria-hidden="true"
													className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
													&rarr;
												</span>
											</p>
										)}
									</div>
								</div>

								<div className="hidden justify-center lg:flex">
									<div className="relative">
										<div
											aria-hidden="true"
											className="absolute inset-0 scale-150 rounded-full bg-(--tile-accent) opacity-25 blur-3xl"
										/>
										<ProjectIcon
											project={project}
											className={cn(
												"landing-float relative size-56 rounded-[3rem] shadow-[0_0_0_6px_#fff,0_40px_80px_rgba(0,0,0,0.35)]",
												project.plate && "p-8"
											)}
										/>
									</div>
								</div>
							</TileLink>
						</div>
					))}
				</div>

				{/* More work */}
				<div className="mt-24">
					<h3
						data-reveal
						className="mb-8 text-2xl font-medium tracking-tight text-foreground">
						More work
					</h3>
					<div className="grid grid-cols-1 gap-5 md:grid-cols-3">
						{MORE_PROJECTS.map((project, index) => (
							<div
								key={project.id}
								id={project.id}
								className="scroll-mt-24 [&>a]:h-full">
								<ProductTile
									project={project}
									index={index}
								/>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
