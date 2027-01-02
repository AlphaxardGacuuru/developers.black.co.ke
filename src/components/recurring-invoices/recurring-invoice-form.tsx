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
import { Checkbox } from "@/components/ui/checkbox"
import { DatePicker, formatLocalDate } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { SelectField, SelectItem } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { useApp } from "@/contexts/AppContext"
import Axios from "@/lib/axios"
import { toast } from "@/lib/toast"
import type { Client, RecurringInvoice } from "@/types"

const DEFAULT_TERMS = "Payment is due within 30 days of invoice date."

export const FREQUENCIES = [
	{ id: "weekly", name: "Weekly" },
	{ id: "monthly", name: "Monthly" },
	{ id: "quarterly", name: "Every 3 months" },
	{ id: "yearly", name: "Yearly" },
]

const textareaClassName =
	"flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"

/**
 * The recurring invoice form shared by the create and edit pages. On each
 * issue date the API creates an invoice from it and emails it to the client.
 */
export default function RecurringInvoiceForm({
	recurringInvoiceId,
}: {
	recurringInvoiceId?: string
}) {
	const props = useApp()
	const router = useRouter()
	const isEditing = Boolean(recurringInvoiceId)

	const [clients, setClients] = useState<Client[]>([])
	const [loading, setLoading] = useState(false)
	const [loadingSchedule, setLoadingSchedule] = useState(isEditing)
	const [errors, setErrors] = useState<Record<string, unknown>>({})

	const [clientId, setClientId] = useState("")
	const [frequency, setFrequency] = useState("monthly")
	const [startDate, setStartDate] = useState(formatLocalDate(new Date()))
	const [endDate, setEndDate] = useState("")
	const [dueInDays, setDueInDays] = useState<number | string>(30)
	const [notes, setNotes] = useState("")
	const [terms, setTerms] = useState(DEFAULT_TERMS)
	const [invoiceItems, setInvoiceItems] = useState<FormItem[]>(toFormItems())
	const [applyWithholdingTax, setApplyWithholdingTax] = useState(false)
	const [isActive, setIsActive] = useState(true)
	const [nextIssueDate, setNextIssueDate] = useState("")

	useEffect(() => {
		props.get("users?type=client", setClients)

		if (!recurringInvoiceId) {
			return
		}

		Axios.get<{ data: RecurringInvoice }>(
			`/api/recurring-invoices/${recurringInvoiceId}`
		)
			.then((res) => {
				const recurringInvoice = res.data.data

				setClientId(String(recurringInvoice.clientId))
				setFrequency(recurringInvoice.frequency)
				setStartDate(recurringInvoice.startDate)
				setEndDate(recurringInvoice.endDate ?? "")
				setDueInDays(recurringInvoice.dueInDays)
				setNotes(recurringInvoice.notes || "")
				setTerms(recurringInvoice.terms || DEFAULT_TERMS)
				setInvoiceItems(toFormItems(recurringInvoice.invoiceItems))
				setApplyWithholdingTax(recurringInvoice.hasWithholdingTax)
				setIsActive(recurringInvoice.isActive)
				setNextIssueDate(recurringInvoice.nextIssueDate)
			})
			.catch((error: unknown) => {
				if (isAxiosError(error)) {
					props.getErrors(error)
				}
			})
			.finally(() => setLoadingSchedule(false))
	}, [recurringInvoiceId])

	const { total } = invoiceTotals(invoiceItems, applyWithholdingTax)

	const fieldError = (field: string) => props.getFieldError(errors[field])

	const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
		event.preventDefault()
		setErrors({})
		setLoading(true)

		const recurringInvoiceData = {
			clientId,
			frequency,
			startDate,
			endDate: endDate || null,
			dueInDays,
			invoiceItems: invoiceItems.filter(
				(item) => item.description.trim() !== ""
			),
			hasWithholdingTax: applyWithholdingTax,
			total,
			notes,
			terms,
			isActive,
		}

		const request = isEditing
			? Axios.put(
					`/api/recurring-invoices/${recurringInvoiceId}`,
					recurringInvoiceData
				)
			: Axios.post("/api/recurring-invoices", recurringInvoiceData)

		request
			.then((response) => {
				toast.success(response.data.message)
				setNextIssueDate(response.data.data.nextIssueDate)
				setIsActive(response.data.data.isActive)

				if (!isEditing) {
					setTimeout(() => router.push("/recurring-invoices"), 500)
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

	if (loadingSchedule) {
		return (
			<div className="flex items-center justify-center gap-2 rounded-2xl border bg-card p-8 text-muted-foreground">
				<Spinner />
				Loading recurring invoice...
			</div>
		)
	}

	return (
		<form
			onSubmit={onSubmit}
			className="space-y-6">
			{nextIssueDate && (
				<p className="rounded-xl border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
					{isActive
						? `The next invoice is issued and emailed on ${nextIssueDate}.`
						: "This schedule is paused or has ended, so no invoices are being issued."}
				</p>
			)}

			<div className="grid gap-6 md:grid-cols-2">
				{/* Client Start */}
				<SelectField
					name="clientId"
					label="Client"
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

				{/* Frequency Start */}
				<SelectField
					name="frequency"
					label="Repeats"
					value={frequency}
					onValueChange={setFrequency}
					error={fieldError("frequency")}
					required>
					{FREQUENCIES.map((option) => (
						<SelectItem
							key={option.id}
							value={option.id}>
							{option.name}
						</SelectItem>
					))}
				</SelectField>
				{/* Frequency End */}
			</div>

			<div className="grid gap-6 md:grid-cols-3">
				{/* Start Date Start */}
				<DatePicker
					label="First Invoice On"
					value={startDate}
					onChange={setStartDate}
					error={fieldError("startDate")}
					helperText={
						isEditing
							? "Changing this or how often it repeats restarts the schedule from this date."
							: undefined
					}
				/>
				{/* Start Date End */}

				{/* End Date Start */}
				<div className="space-y-1">
					<DatePicker
						label="Last Invoice By (optional)"
						value={endDate}
						onChange={setEndDate}
						error={fieldError("endDate")}
					/>
					{endDate && (
						<Button
							type="button"
							variant="ghost"
							size="sm"
							onClick={() => setEndDate("")}>
							Repeat with no end date
						</Button>
					)}
				</div>
				{/* End Date End */}

				{/* Due In Days Start */}
				<Input
					type="number"
					label="Due After (days)"
					min="0"
					max="365"
					value={dueInDays}
					onChange={(e) => setDueInDays(e.target.value)}
					error={fieldError("dueInDays")}
					required
				/>
				{/* Due In Days End */}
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
						className={textareaClassName}
					/>
					<InputError message={fieldError("terms")} />
				</div>
				{/* Terms End */}
			</div>

			{/* Active Start */}
			<div className="flex items-center gap-3 rounded-xl border px-4 py-3">
				<Checkbox
					id="isActive"
					checked={isActive}
					onCheckedChange={(checked) => setIsActive(checked === true)}
				/>
				<Label
					htmlFor="isActive"
					className="cursor-pointer text-sm text-muted-foreground">
					Active (untick to pause; periods missed while paused are skipped)
				</Label>
			</div>
			{/* Active End */}

			{/* Form Actions Section Start */}
			<div className="flex justify-between">
				<Link
					href="/recurring-invoices"
					variant="outline">
					<ArrowLeft className="size-4" />
					Back to Recurring Invoices
				</Link>

				<Button
					type="submit"
					disabled={loading}>
					{isEditing ? "Update Recurring Invoice" : "Create Recurring Invoice"}
					{loading && <Spinner />}
				</Button>
			</div>
			{/* Form Actions Section End */}
		</form>
	)
}
