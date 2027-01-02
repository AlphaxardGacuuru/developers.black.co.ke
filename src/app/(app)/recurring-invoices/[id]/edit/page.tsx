"use client"

import { useParams } from "next/navigation"
import Heading from "@/components/heading"
import RecurringInvoiceForm from "@/components/recurring-invoices/recurring-invoice-form"
import { Head, useLayout } from "@/lib/spa"

export default function EditRecurringInvoice() {
	const { id } = useParams<{ id: string }>()

	useLayout({
		breadcrumbs: [
			{ title: "Invoices", href: "/invoices" },
			{ title: "Recurring", href: "/recurring-invoices" },
			{ title: "Edit", href: `/recurring-invoices/${id}/edit` },
		],
	})

	return (
		<>
			<Head title="Edit Recurring Invoice" />

			<div className="flex flex-1 flex-col gap-6 p-4">
				{/* Page Header Section Start */}
				<Heading
					title="Edit Recurring Invoice"
					description="Change what the client is billed from the next invoice on, or pause the schedule."
				/>
				{/* Page Header Section End */}

				{/* Recurring Invoice Form Section Start */}
				<RecurringInvoiceForm recurringInvoiceId={id} />
				{/* Recurring Invoice Form Section End */}
			</div>
		</>
	)
}
