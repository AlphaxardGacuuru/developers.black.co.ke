"use client"

import type { ColumnDef, RowSelectionState } from "@tanstack/react-table"
import { isAxiosError } from "axios"
import { ArrowLeft } from "lucide-react"
import { useEffect, useState } from "react"
import { PageHeader } from "@/components/page-header"
import { FREQUENCIES } from "@/components/recurring-invoices/recurring-invoice-form"
import { Badge } from "@/components/ui/badge"
import { DataTable } from "@/components/ui/data-table"
import { Link } from "@/components/ui/link"
import { useApp } from "@/contexts/AppContext"
import Axios from "@/lib/axios"
import { laravelPagination } from "@/lib/laravel-pagination"
import { Head, useLayout } from "@/lib/spa"
import { toast } from "@/lib/toast"
import type { PaginatedResponse, RecurringInvoice } from "@/types"

type RecurringInvoiceListResponse = PaginatedResponse<RecurringInvoice>

const EMPTY_RECURRING_INVOICES: RecurringInvoiceListResponse = {
	data: [],
	meta: { current_page: 1, last_page: 1, per_page: 20, total: 0 },
}

const frequencyLabel = (frequency: string) =>
	FREQUENCIES.find((option) => option.id === frequency)?.name ?? frequency

export default function RecurringInvoices() {
	const props = useApp()

	useLayout({
		breadcrumbs: [
			{ title: "Invoices", href: "/invoices" },
			{ title: "Recurring", href: "/recurring-invoices" },
		],
	})

	const [recurringInvoices, setRecurringInvoices] =
		useState<RecurringInvoiceListResponse>(() =>
			props.getLocalStorage("recurringInvoices", EMPTY_RECURRING_INVOICES)
		)
	const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

	useEffect(() => {
		props.getPaginated(
			"recurring-invoices",
			setRecurringInvoices,
			"recurringInvoices"
		)
	}, [])

	/*
	 * Delete Recurring Invoice. Invoices it already issued are kept.
	 */
	const onDelete = (id: number | (string | number)[]) => {
		const ids = Array.isArray(id) ? id.map(String) : [String(id)]

		Axios.delete(`/api/recurring-invoices/${ids.join(",")}`)
			.then((res) => {
				toast.success(res.data.message)
				setRecurringInvoices((prev) => ({
					...prev,
					data: prev.data.filter(
						(recurringInvoice) => !ids.includes(String(recurringInvoice.id))
					),
				}))
			})
			.catch((error: unknown) => {
				if (isAxiosError(error)) {
					props.getErrors(error)
				}
			})
			.finally(() => setRowSelection({}))
	}

	const columns: ColumnDef<RecurringInvoice, unknown>[] = [
		{
			id: "iteration",
			header: "#",
			cell: ({ row }) => props.iterator(row.index, recurringInvoices),
		},
		{
			accessorKey: "clientName",
			header: "Client",
		},
		{
			accessorKey: "amount",
			header: "Amount",
			cell: ({ row }) => (
				<div className="whitespace-nowrap text-green-600">
					<small>KES</small> {row.original.amount}
				</div>
			),
		},
		{
			accessorKey: "frequency",
			header: "Repeats",
			cell: ({ row }) => frequencyLabel(row.original.frequency),
		},
		{
			accessorKey: "nextIssueDate",
			header: "Next Invoice",
			cell: ({ row }) => (
				<div className="whitespace-nowrap">
					{row.original.isActive ? row.original.nextIssueDate : "—"}
				</div>
			),
		},
		{
			accessorKey: "invoicesIssued",
			header: "Issued",
		},
		{
			accessorKey: "isActive",
			header: "Status",
			cell: ({ row }) => (
				<Badge
					className={
						row.original.isActive
							? "border-transparent bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
							: "border-transparent bg-muted text-muted-foreground"
					}>
					{row.original.isActive ? "Active" : "Paused"}
				</Badge>
			),
		},
	]

	return (
		<>
			<Head title="Recurring Invoices" />

			<div className="flex flex-1 flex-col gap-2">
				{/* Page Header Section Start */}
				<PageHeader
					title="Recurring Invoices"
					description="Invoices created and emailed to clients automatically, on a schedule.">
					<Link
						href="/invoices"
						variant="outline">
						<ArrowLeft />
						Invoices
					</Link>
				</PageHeader>
				{/* Page Header Section End */}

				{/* Recurring Invoices Table Section Start */}
				<div className="rounded-2xl border bg-card p-4">
					<DataTable
						createHref="/recurring-invoices/create"
						createLabel="Create recurring invoice"
						rowSelection={rowSelection}
						setRowSelection={setRowSelection}
						columns={columns}
						data={recurringInvoices.data ?? []}
						emptyMessage={
							props.loadingItems > 0 ? "Loading…" : "No recurring invoices yet"
						}
						editHref={(recurringInvoice) =>
							`/recurring-invoices/${recurringInvoice.id}/edit`
						}
						onDelete={(recurringInvoice) => onDelete(recurringInvoice.id)}
						onBulkDelete={(ids) => onDelete(ids)}
						getItemLabel={(recurringInvoice) =>
							`recurring invoice for ${recurringInvoice.clientName}`
						}
						pagination={laravelPagination(
							recurringInvoices,
							(endpoint) => props.getPaginated(endpoint, setRecurringInvoices),
							setRecurringInvoices
						)}
					/>
				</div>
				{/* Recurring Invoices Table Section End */}
			</div>
		</>
	)
}
