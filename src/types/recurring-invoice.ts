import type { InvoiceItem } from "./invoice"

export type RecurringInvoiceFrequency = "weekly" | "monthly" | "quarterly" | "yearly"

// The amount comes back already formatted (number_format), so it's a string.
export type RecurringInvoice = {
	id: number
	clientId: number
	clientName: string
	clientEmail: string
	frequency: RecurringInvoiceFrequency
	startDate: string
	endDate: string | null
	nextIssueDate: string
	dueInDays: number
	hasWithholdingTax: boolean
	amount: string
	isActive: boolean
	invoicesIssued: number
	notes: string | null
	terms: string | null
	invoiceItems: InvoiceItem[]
	createdAt: string
	updatedAt: string
}
