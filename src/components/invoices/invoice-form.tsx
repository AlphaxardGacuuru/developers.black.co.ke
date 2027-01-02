"use client"

import { isAxiosError } from "axios"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import InputError from "@/components/input-error"
import InvoiceItemsFields, {
	invoiceTotals,
	toFormItems,
} from "@/components/invoices/invoice-items-fields"
import type { FormItem } from "@/components/invoices/invoice-items-fields"
import { Button } from "@/components/ui/button"
import { DatePicker, formatLocalDate } from "@/components/ui/date-picker"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { SelectField, SelectItem } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { useApp } from "@/contexts/AppContext"
import Axios from "@/lib/axios"
import { toast } from "@/lib/toast"
import type { Client, Invoice } from "@/types"

const DEFAULT_TERMS = "Payment is due within 30 days of invoice date."

const textareaClassName =
	"flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"

/**
 * The invoice form shared by the create and edit pages: client, dates, line
 * items, 5% withholding tax, notes and terms. With `invoiceId` it loads that
 * invoice and saves with PUT; without, it creates one with POST. With
 * `duplicateId` it creates a new invoice pre-filled from that one, dated today.
 */
export default function InvoiceForm({
	invoiceId,
	duplicateId,
}: {
	invoiceId?: string
	duplicateId?: string
}) {
	const props = useApp()
	const router = useRouter()
	const isEditing = Boolean(invoiceId)

	const [clients, setClients] = useState<Client[]>([])
	const [loading, setLoading] = useState(false)
	const [loadingInvoice, setLoadingInvoice] = useState(Boolean(invoiceId ?? duplicateId))
	const [errors, setErrors] = useState<Record<string, unknown>>({})

	const [clientId, setClientId] = useState("")
	const [issueDate, setIssueDate] = useState(formatLocalDate(new Date()))
	const [dueDate, setDueDate] = useState("")
	const [notes, setNotes] = useState("")
	const [terms, setTerms] = useState(DEFAULT_TERMS)
	const [invoiceItems, setInvoiceItems] = useState<FormItem[]>(toFormItems())
	const [applyWithholdingTax, setApplyWithholdingTax] = useState(false)

	useEffect(() => {
		props.get("users?type=client", setClients)

		if (!invoiceId) {
			// Due in 30 days by default
			const defaultDueDate = new Date()
			defaultDueDate.setDate(defaultDueDate.getDate() + 30)
			setDueDate(formatLocalDate(defaultDueDate))
		}

		const sourceId = invoiceId ?? duplicateId

		if (!sourceId) {
			return
		}

		Axios.get<{ data: Invoice }>(`/api/invoices/${sourceId}`)
			.then((res) => {
				const invoice = res.data.data

				// A duplicate keeps today's dates
				if (invoiceId) {
					setIssueDate(invoice.issueDate || formatLocalDate(new Date()))
					setDueDate(invoice.dueDate || "")
				}

				setClientId(String(invoice.clientId ?? ""))
				setNotes(invoice.notes || "")
				setTerms(invoice.terms || DEFAULT_TERMS)
				setInvoiceItems(toFormItems(invoice.invoiceItems))
				setApplyWithholdingTax(parseFloat(String(invoice.withholdingTax)) > 0)
			})
			.catch((error: unknown) => {
				if (isAxiosError(error)) {
					props.getErrors(error)
				}
			})
			.finally(() => setLoadingInvoice(false))
	}, [invoiceId, duplicateId])

	const { withholdingTax, total } = invoiceTotals(
		invoiceItems,
		applyWithholdingTax
	)

	const fieldError = (field: string) => props.getFieldError(errors[field])

	const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
		event.preventDefault()
		setErrors({})
		setLoading(true)

		const invoiceData = {
			clientId,
			issueDate,
			dueDate,
			invoiceItems: invoiceItems.filter(
				(item) => item.description.trim() !== ""
			),
			withholdingTax,
			total,
			notes,
			terms,
			...(isEditing ? {} : { status: "not_paid" }),
		}

		const request = isEditing
			? Axios.put(`/api/invoices/${invoiceId}`, invoiceData)
			: Axios.post("/api/invoices", invoiceData)

		request
			.then((response) => {
				toast.success(response.data.message)

				if (!isEditing) {
					setTimeout(() => router.push("/invoices"), 500)
				}
			})
			.catch((error: unknown) => {
				if (
					isAxiosError(error) &&
					error.response?.status === 422 &&
					error.response.data?.errors
				) {
					setErrors(error.response.data.errors)
				} else if (isAxiosError(error)) {
					props.getErrors(error)
				}
			})
			.finally(() => setLoading(false))
	}

	if (loadingInvoice) {
		return (
			<div className="flex items-center justify-center gap-2 rounded-2xl border bg-card p-8 text-muted-foreground">
				<Spinner />
				Loading invoice...
			</div>
		)
	}

	return (
		<form
			onSubmit={onSubmit}
			className="space-y-6">
			{/* Client Start */}
			<SelectField
				name="clientId"
				label="Client"
				placeholder="Select client"
				value={clientId || undefined}
				onValueChange={setClientId}
				error={fieldError("clientId")}
				required>
				{clients.map((client) => (
					<SelectItem
						key={client.id}
						value={String(client.id)}>
						{client.name}
					</SelectItem>
				))}
			</SelectField>
			{/* Client End */}

			<div className="grid gap-6 md:grid-cols-2">
				{/* Issue Date Start */}
				<DatePicker
					label="Issue Date"
					value={issueDate}
					onChange={setIssueDate}
					error={fieldError("issueDate")}
				/>
				{/* Issue Date End */}

				{/* Due Date Start */}
				<DatePicker
					label="Due Date"
					value={dueDate}
					onChange={setDueDate}
					error={fieldError("dueDate")}
				/>
				{/* Due Date End */}
			</div>

			<InvoiceItemsFields
				invoiceItems={invoiceItems}
				setInvoiceItems={setInvoiceItems}
				applyWithholdingTax={applyWithholdingTax}
				setApplyWithholdingTax={setApplyWithholdingTax}
				fieldError={fieldError}
			/>

			<div className="grid gap-6 md:grid-cols-2">
				{/* Notes Start */}
				<div className="grid gap-2">
					<Label htmlFor="notes">Notes</Label>
					<textarea
						id="notes"
						name="notes"
						rows={4}
						value={notes}
						onChange={(e) => setNotes(e.target.value)}
						placeholder="Additional notes or comments..."
						className={textareaClassName}
					/>
					<InputError message={fieldError("notes")} />
				</div>
				{/* Notes End */}

				{/* Terms Start */}
				<div className="grid gap-2">
					<Label htmlFor="terms">Terms & Conditions</Label>
					<textarea
						id="terms"
						name="terms"
						rows={4}
						value={terms}
						onChange={(e) => setTerms(e.target.value)}
						placeholder="Payment terms..."
						className={textareaClassName}
					/>
					<InputError message={fieldError("terms")} />
				</div>
				{/* Terms End */}
			</div>

			{/* Form Actions Section Start */}
			<div className="flex justify-between">
				<Button
					variant="outline"
					asChild>
					<Link
						href="/invoices"
						variant="unstyled"
						size="none">
						<ArrowLeft className="size-4" />
						Back to Invoices
					</Link>
				</Button>

				<Button
					type="submit"
					disabled={loading}>
					{isEditing ? "Update Invoice" : "Create Invoice"}
					{loading && <Spinner />}
				</Button>
			</div>
			{/* Form Actions Section End */}
		</form>
	)
}
