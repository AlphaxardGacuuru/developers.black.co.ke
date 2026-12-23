import type { CSSProperties, HTMLAttributes } from "react"
import Img from "next/image"
import { Link } from "@/components/ui/link"
import { cn } from "@/lib/utils"
import type { Brand, Project } from "@/components/landing/data"

/** CSS variables that colour a tile (and the cursor over it) from a brand */
export function brandStyle(brand: Brand, delay = 0) {
	const dark = brand.tone === "dark"

	return {
		"--tile-bg": brand.bg,
		"--tile-fg": dark ? "#1a1a1a" : "#ffffff",
		"--tile-muted": dark ? "rgba(26, 26, 26, 0.8)" : "rgba(255, 255, 255, 0.82)",
		"--tile-accent": brand.accent ?? (dark ? "#1a1a1a" : "#ffffff"),
		"--reveal-delay": `${delay}s`,
	} as CSSProperties
}

export function hostname(href: string) {
	return new URL(href).hostname.replace(/^www\./, "")
}

/** A tile that links to the project when it's public, or a plain block when not */
export function TileLink({
	href,
	...props
}: HTMLAttributes<HTMLElement> & { href?: string; "data-tilt"?: string; "data-reveal"?: boolean }) {
	return href ? (
		<Link
			variant="unstyled"
			href={href}
			target="_blank"
			{...props}
		/>
	) : (
		<div {...props} />
	)
}

export function ProjectIcon({
	project,
	className,
}: {
	project: Project
	className?: string
}) {
	return (
		<Img
			src={project.icon}
			width={512}
			height={512}
			alt=""
			data-tilt-icon
			className={cn(
				"size-11 rounded-xl object-contain shadow-[0_0_0_3px_#fff,0_10px_24px_rgba(0,0,0,0.35)]",
				project.plate && "bg-white p-1",
				className
			)}
		/>
	)
}

export function StackChips({ stack }: { stack: string[] }) {
	if (!stack.length) {
		return null
	}

	return (
		<ul className="flex flex-wrap gap-1.5">
			{stack.map((item) => (
				<li
					key={item}
					className="rounded-full border border-(--tile-fg)/20 px-2.5 py-0.5 text-xs text-(--tile-fg)">
					{item}
				</li>
			))}
		</ul>
	)
}

export function ProductTile({ project, index }: { project: Project; index: number }) {
	return (
		<TileLink
			href={project.href}
			data-tilt="10"
			data-reveal
			style={brandStyle(project.brand, (index % 3) * 0.1)}
			className="group flex flex-col rounded-3xl bg-(--tile-bg) p-7 text-(--tile-fg) no-underline">
			<div className="mb-6 flex items-center gap-3">
				<ProjectIcon project={project} />
				<div className="min-w-0">
					<p className="text-sm font-semibold tracking-wide text-(--tile-fg) uppercase">
						{project.name}
					</p>
					<p className="text-xs text-(--tile-muted)">{project.sector}</p>
				</div>
			</div>
			<h3 className="mb-2 text-xl leading-snug font-medium text-(--tile-fg)">
				{project.title}
			</h3>
			{project.text && (
				<p className="mb-5 text-sm leading-relaxed text-(--tile-muted)">
					{project.text}
				</p>
			)}
			<div className="mt-auto space-y-5 pt-2">
				<StackChips stack={project.stack} />
				{project.href && (
					<p className="text-sm font-medium text-(--tile-fg)">
						{hostname(project.href)}{" "}
						<span
							aria-hidden="true"
							className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
							&rarr;
						</span>
					</p>
				)}
			</div>
		</TileLink>
	)
}
