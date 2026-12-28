import { Link } from "@/components/ui/link"
import { BLACK_APPS } from "@/components/landing/data"
import { ProductTile } from "@/components/landing/product-tile"

export function BlackApps() {
	return (
		<section
			id="products"
			className="scroll-mt-10 border-y border-border/60 bg-muted/50 px-6 py-24 lg:px-8 lg:py-32">
			<div className="mx-auto max-w-7xl">
				<div
					data-reveal
					className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
					<div className="max-w-2xl">
						<p className="mb-3 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
							My own products
						</p>
						<h2 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
							Nine apps I build and run myself.
						</h2>
						<p className="mt-4 text-lg text-muted-foreground">
							I design, build and run every Black app myself, from the database to the
							payments to the app on your phone.
						</p>
					</div>
					<Link
						variant="outline"
						size="lg"
						href="https://black.co.ke"
						target="_blank"
						className="normal-case self-start md:self-auto">
						See them all on black.co.ke
					</Link>
				</div>

				<div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
					{BLACK_APPS.map((app, index) => (
						<ProductTile
							key={app.id}
							project={app}
							index={index}
						/>
					))}
				</div>
			</div>
		</section>
	)
}
