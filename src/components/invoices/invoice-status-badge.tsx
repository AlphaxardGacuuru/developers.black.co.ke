import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

// Soft tints in the same colours the dashboard and summary cards use.
const STATUS_CLASSES: Record<string, string> = {
	not_paid: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
	partially_paid: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
	paid: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
	overpaid: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
}

export const INVOICE_STATUSES = [
	{ id: "not_paid", name: "Not Paid" },
	{ id: "partially_paid", name: "Partially Paid" },
	{ id: "paid", name: "Paid" },
	{ id: "overpaid", name: "Overpaid" },
]

/** "partially_paid" -> "Partially Paid" */
export function invoiceStatusLabel(status?: string | null): string {
	return (status ?? "")
		.split("_")
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(" ")
}

export function InvoiceStatusBadge({
	status,
	className,
}: {
	status?: string | null
	className?: string
}) {
	return (
		<Badge
			className={cn(
				"border-transparent",
				STATUS_CLASSES[status ?? ""] ?? "bg-muted text-muted-foreground",
				className
			)}>
			{invoiceStatusLabel(status)}
		</Badge>
	)
}
