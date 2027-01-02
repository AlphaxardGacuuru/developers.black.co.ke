"use client"

import { useParams } from "next/navigation"
import InvoiceForm from "@/components/invoices/invoice-form"
import Heading from "@/components/heading"
import { Head, useLayout } from "@/lib/spa"

export default function DuplicateInvoice() {
	const { id } = useParams<{ id: string }>()

	useLayout({
		breadcrumbs: [
			{ title: "Invoices", href: "/invoices" },
			{ title: "Duplicate", href: `/invoices/${id}/duplicate` },
		],
	})

	return (
		<>
			<Head title="Duplicate Invoice" />

			<div className="flex flex-1 flex-col gap-6 p-4">
				{/* Page Header Section Start */}
				<Heading
					title="Duplicate Invoice"
					description="A new invoice with the same client, items and terms, dated today. Nothing is saved until you create it."
				/>
				{/* Page Header Section End */}

				{/* Invoice Form Section Start */}
				<InvoiceForm duplicateId={id} />
				{/* Invoice Form Section End */}
			</div>
		</>
	)
}
