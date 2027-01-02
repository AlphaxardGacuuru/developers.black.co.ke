"use client"

import Heading from "@/components/heading"
import RecurringInvoiceForm from "@/components/recurring-invoices/recurring-invoice-form"
import { Head, useLayout } from "@/lib/spa"

export default function CreateRecurringInvoice() {
	useLayout({
		breadcrumbs: [
			{ title: "Invoices", href: "/invoices" },
			{ title: "Recurring", href: "/recurring-invoices" },
			{ title: "Create", href: "/recurring-invoices/create" },
		],
	})

	return (
		<>
			<Head title="Create Recurring Invoice" />

			<div className="flex flex-1 flex-col gap-6 p-4">
				{/* Page Header Section Start */}
				<Heading
					title="Create Recurring Invoice"
					description="Bill a client on a schedule. Each invoice is created and emailed to them on its date."
				/>
				{/* Page Header Section End */}

				{/* Recurring Invoice Form Section Start */}
				<RecurringInvoiceForm />
				{/* Recurring Invoice Form Section End */}
			</div>
		</>
	)
}
