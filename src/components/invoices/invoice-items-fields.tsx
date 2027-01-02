"use client"

import { Plus, X } from "lucide-react"
import type { Dispatch, SetStateAction } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { InvoiceItem } from "@/types"

export type FormItem = {
	item: string
	description: string
	quantity: number | string
	rate: number | string
	amount: number
}

export const emptyItem = (): FormItem => ({
	item: "",
	description: "",
	quantity: 1,
	rate: 0,
	amount: 0,
})

/** Saved items as the form edits them, or one empty row when there are none */
export const toFormItems = (items?: Partial<InvoiceItem>[]): FormItem[] =>
	items?.length
		? items.map((item) => ({
				item: item.item || "",
				description: item.description || "",
				quantity: parseFloat(String(item.quantity)) || 1,
				rate: parseFloat(String(item.rate)) || 0,
				amount: parseFloat(String(item.amount)) || 0,
			}))
		: [emptyItem()]

// Format currency with commas
export const formatCurrency = (amount: number): string =>
	amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")

const itemAmount = (quantity: number | string, rate: number | string): number =>
	(parseFloat(String(quantity)) || 0) * (parseFloat(String(rate)) || 0)

/** Subtotal, 5% withholding tax and total of the items */
export const invoiceTotals = (items: FormItem[], applyWithholdingTax: boolean) => {
	const subtotal = items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0)
	const withholdingTax = applyWithholdingTax ? subtotal * 0.05 : 0

	return { subtotal, withholdingTax, total: subtotal - withholdingTax }
}

/**
 * The line items and totals shared by the invoice and recurring invoice forms.
 */
export default function InvoiceItemsFields({
	invoiceItems,
	setInvoiceItems,
	applyWithholdingTax,
	setApplyWithholdingTax,
	fieldError,
}: {
	invoiceItems: FormItem[]
	setInvoiceItems: Dispatch<SetStateAction<FormItem[]>>
	applyWithholdingTax: boolean
	setApplyWithholdingTax: (apply: boolean) => void
	fieldError: (field: string) => string | undefined
}) {
	const updateInvoiceItem = (
		index: number,
		field: keyof Omit<FormItem, "amount">,
		value: string
	) => {
		setInvoiceItems((current) =>
			current.map((item, i) => {
				if (i !== index) {
					return item
				}

				const updated = { ...item, [field]: value }

				// Recalculate amount if quantity or rate changes
				if (field === "quantity" || field === "rate") {
					updated.amount = itemAmount(updated.quantity, updated.rate)
				}

				return updated
			})
		)
	}

	const addInvoiceItem = () =>
		setInvoiceItems((current) => [...current, emptyItem()])

	const removeInvoiceItem = (index: number) => {
		if (invoiceItems.length > 1) {
			setInvoiceItems((current) => current.filter((_, i) => i !== index))
		}
	}

	const { subtotal, withholdingTax, total } = invoiceTotals(
		invoiceItems,
		applyWithholdingTax
	)

	return (
		<>
			{/* Invoice Items Section Start */}
			<div className="space-y-4">
				<div className="flex items-center justify-between">
					<h3 className="text-lg font-semibold">Invoice Items</h3>
					<Button
						type="button"
						variant="outline"
						onClick={addInvoiceItem}>
						<Plus />
						Add Item
					</Button>
				</div>

				<div className="space-y-3">
					{invoiceItems.map((item, index) => (
						<div
							key={index}
							className="grid grid-cols-12 gap-3 rounded-xl border bg-card p-4">
							{/* Item Start */}
							<div className="col-span-12 md:col-span-3">
								<Input
									type="text"
									label="Item"
									value={item.item}
									onChange={(e) =>
										updateInvoiceItem(index, "item", e.target.value)
									}
									error={fieldError(`invoiceItems.${index}.item`)}
									required
								/>
							</div>
							{/* Item End */}

							{/* Description Start */}
							<div className="col-span-12 md:col-span-4">
								<Input
									type="text"
									label="Description"
									value={item.description}
									onChange={(e) =>
										updateInvoiceItem(index, "description", e.target.value)
									}
									error={fieldError(`invoiceItems.${index}.description`)}
								/>
							</div>
							{/* Description End */}

							{/* Quantity Start */}
							<div className="col-span-6 md:col-span-2">
								<Input
									type="number"
									label="Quantity"
									min="0"
									step="0.01"
									value={item.quantity}
									onChange={(e) =>
										updateInvoiceItem(index, "quantity", e.target.value)
									}
									error={fieldError(`invoiceItems.${index}.quantity`)}
									required
								/>
							</div>
							{/* Quantity End */}

							{/* Rate Start */}
							<div className="col-span-6 md:col-span-3">
								<Input
									type="number"
									label="Rate (KES)"
									min="0"
									step="0.01"
									value={item.rate}
									onChange={(e) =>
										updateInvoiceItem(index, "rate", e.target.value)
									}
									error={fieldError(`invoiceItems.${index}.rate`)}
									required
								/>
							</div>
							{/* Rate End */}

							<div className="col-span-12 flex items-center justify-between gap-3">
								<p className="text-sm text-muted-foreground">
									Amount:{" "}
									<span className="font-medium text-foreground">
										KES {formatCurrency(item.amount)}
									</span>
								</p>
								<Button
									type="button"
									variant="ghost"
									size="icon"
									aria-label="Remove item"
									onClick={() => removeInvoiceItem(index)}
									disabled={invoiceItems.length === 1}
									className="hover:text-destructive">
									<X />
								</Button>
							</div>
						</div>
					))}
				</div>
			</div>
			{/* Invoice Items Section End */}

			{/* Totals Section Start */}
			<div className="flex justify-end">
				<div className="w-full space-y-3 md:w-96">
					<div className="flex items-center justify-between px-4 py-2 text-muted-foreground">
						<span>Subtotal:</span>
						<span>KES {formatCurrency(subtotal)}</span>
					</div>

					{/* Withholding Tax Start */}
					<div className="flex items-center justify-between rounded-xl border px-4 py-2">
						<div className="flex items-center gap-3">
							<Checkbox
								id="withholdingTax"
								checked={applyWithholdingTax}
								onCheckedChange={(checked) =>
									setApplyWithholdingTax(checked === true)
								}
							/>
							<Label
								htmlFor="withholdingTax"
								className="cursor-pointer text-sm text-muted-foreground">
								Withholding Tax (5%)
							</Label>
						</div>
						{applyWithholdingTax && (
							<span className="ml-3 text-sm whitespace-nowrap text-red-500">
								- KES {formatCurrency(withholdingTax)}
							</span>
						)}
					</div>
					{/* Withholding Tax End */}

					<div className="flex items-center justify-between rounded-xl border bg-muted/40 px-4 py-3">
						<span className="text-lg">Total:</span>
						<span className="text-xl font-semibold">
							KES {formatCurrency(total)}
						</span>
					</div>
				</div>
			</div>
			{/* Totals Section End */}
		</>
	)
}
