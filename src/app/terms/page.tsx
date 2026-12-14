import type { Metadata } from "next"
import LegalDocument, { type LegalSection } from "@/components/legal/legal-document"
import { LEGAL } from "@/lib/legal"

export const metadata: Metadata = {
	title: `Terms of Service | ${LEGAL.appName}`,
}

const sections: LegalSection[] = [
	{
		id: "about",
		title: "About these terms",
		body: (
			<>
				<p>
					These Terms of Service ("Terms") are a binding agreement between you (or
					the business you represent) and {LEGAL.operator} ("we", "us"), trading
					as {LEGAL.appName} at <a href={LEGAL.website}>{LEGAL.website}</a>. They
					apply to our software development and consulting services (the
					"Services") and to the client portal where you view invoices, payments,
					credit notes and deductions (the "Portal").
				</p>
				<p>
					By creating a Portal account, logging in, accepting a proposal or quote,
					or paying an invoice, you accept these Terms and our{" "}
					<a href="/privacy">Privacy Policy</a>. If you accept on behalf of a
					business, you confirm you are authorised to bind it.
				</p>
				<p>
					Where a signed proposal, quote, statement of work or other written
					agreement with you (an "Agreement") says something different from these
					Terms, the Agreement wins for that engagement.
				</p>
			</>
		),
	},
	{
		id: "portal",
		title: "Your Portal account",
		body: (
			<>
				<p>
					Portal accounts are for our clients and are usually created by us using
					the name, email address and phone number you give us. You may also be
					able to register yourself.
				</p>
				<ul>
					<li>Give accurate information and keep it up to date.</li>
					<li>
						Keep your password secure. You are responsible for activity on your
						account. Tell us at once at{" "}
						<a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a> if
						you think it has been compromised.
					</li>
					<li>
						Use the Portal only to manage your own engagement with us. Do not try
						to access other clients' data, break, overload or scrape the Portal,
						or gain unauthorised access to it.
					</li>
				</ul>
				<p>
					The Portal is provided "as is". We work to keep it running and accurate,
					but if it shows something different from an invoice or Agreement we
					sent you, the invoice or Agreement wins. Contact us if anything looks
					wrong.
				</p>
			</>
		),
	},
	{
		id: "services",
		title: "Our services and scope",
		body: (
			<>
				<p>
					The scope, deliverables, timeline and price of each piece of work are
					those set out in the proposal, quote, Agreement or invoice for it.
					Anything outside that scope, including new features or changes after
					work has been accepted, is extra work that we will quote for separately
					before starting.
				</p>
				<p>
					We will carry out the Services with reasonable care and skill and in
					line with good industry practice. You agree to give us the information,
					content, access, accounts and timely feedback we reasonably need. Delays
					caused by missing input from you may move the timeline.
				</p>
			</>
		),
	},
	{
		id: "payment",
		title: "Invoices and payment",
		body: (
			<>
				<ul>
					<li>
						Invoices are issued in Kenya Shillings (KES) and emailed to you as PDF
						files. They are payable within the time stated on the invoice, by the
						M-Pesa or other payment instructions shown on it.
					</li>
					<li>
						Prices include or exclude taxes as stated on the invoice. If you are a
						withholding tax agent and deduct withholding tax, send us the KRA
						withholding certificate so we can record the deduction against your
						invoice.
					</li>
					<li>
						Payments are recorded against your invoices in the Portal. Where an
						invoice is reduced or cancelled, we issue a credit note.
					</li>
					<li>
						If an invoice is not paid on time, we may send reminders, pause work
						or access to deliverables we host until it is paid, and charge
						reasonable costs of recovering the debt, as allowed by law and any
						Agreement.
					</li>
					<li>
						If you dispute an invoice, tell us in writing within 14 days of
						receiving it, explaining why, and pay any part that is not in
						dispute.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "ip",
		title: "Ownership of the work",
		body: (
			<>
				<p>
					Unless an Agreement says otherwise, ownership of the copyright and other
					intellectual property in the deliverables we create specifically for
					you passes to you once you have paid all invoices for that work in
					full. Until then, we grant you a licence to use the deliverables for
					review and testing.
				</p>
				<p>
					We keep ownership of our pre-existing tools, libraries, templates and
					know-how, and of general improvements to them. Where these are part of a
					deliverable, you get a perpetual, non-exclusive licence to use them as
					part of that deliverable. Open-source software included in a
					deliverable stays under its own licence.
				</p>
				<p>
					You confirm that you own or have permission to use any content, logos,
					data or materials you give us, and that our use of them for your project
					will not infringe anyone's rights under the Copyright Act, 2001 or
					otherwise.
				</p>
				<p>
					Unless you tell us not to, we may mention you as a client and describe
					the work in general terms in our portfolio, without revealing
					confidential information.
				</p>
			</>
		),
	},
	{
		id: "confidentiality",
		title: "Confidentiality",
		body: (
			<p>
				Each of us will keep the other's confidential information (including
				business plans, source code, credentials, customer data and the terms of
				our Agreement) secret and use it only for the engagement, except where it
				is already public, independently developed, or must be disclosed by law.
				This continues after the engagement ends. Where we process personal data
				on your behalf (for example your customers' data in a system we build or
				maintain), we do so only on your instructions and in line with the Data
				Protection Act, 2019.
			</p>
		),
	},
	{
		id: "warranties",
		title: "Warranties and acceptance",
		body: (
			<>
				<p>
					Please review each deliverable when we hand it over and tell us about
					any defect, meaning a failure to work as agreed in the scope. We will
					fix defects you report within the warranty period stated in the
					Agreement or, if none is stated, within 30 days of handover, at no extra
					cost.
				</p>
				<p>
					We do not promise that software will be free of every error or will run
					without interruption, or that it will produce particular business
					results. We are not responsible for problems caused by changes made by
					others, third-party services, hosting you control, or use outside what
					was agreed.
				</p>
			</>
		),
	},
	{
		id: "liability",
		title: "Liability",
		body: (
			<>
				<p>
					To the extent the law allows, we are not liable for indirect or
					consequential loss, loss of profits, revenue, business or data, and our
					total liability to you for any claim arising from an engagement is
					limited to the fees you paid us for that engagement in the 12 months
					before the claim.
				</p>
				<p>
					Nothing in these Terms limits liability for fraud, for death or personal
					injury caused by negligence, or any liability that cannot be limited
					under Kenyan law, including your rights under the Consumer Protection
					Act, 2012 where it applies to you.
				</p>
			</>
		),
	},
	{
		id: "termination",
		title: "Ending an engagement",
		body: (
			<>
				<p>
					Either of us may end an engagement as set out in the Agreement or, if it
					says nothing, by giving 14 days' written notice. Either of us may end it
					at once if the other seriously breaches these Terms and does not put it
					right within 14 days of being asked to.
				</p>
				<p>
					When an engagement ends you pay for work done and costs incurred up to
					that date, and we hand over the deliverables you have paid for. The
					sections on payment, ownership, confidentiality and liability continue
					to apply.
				</p>
				<p>
					You can ask us to close your Portal account at any time. We keep
					invoice and payment records for as long as the law requires, as
					described in our <a href="/privacy">Privacy Policy</a>.
				</p>
			</>
		),
	},
	{
		id: "changes",
		title: "Changes to these Terms",
		body: (
			<p>
				We may update these Terms from time to time. We will post the new version
				here and update the date above, and tell active clients about material
				changes by email. Changes do not affect an Agreement already signed unless
				we both agree.
			</p>
		),
	},
	{
		id: "law",
		title: "Governing law and disputes",
		body: (
			<p>
				These Terms are governed by the laws of Kenya. If you have a complaint,
				contact us first and we will try to resolve it within 30 days. Any dispute
				we cannot resolve will be decided by the courts of Kenya.
			</p>
		),
	},
	{
		id: "contact",
		title: "Contact us",
		body: (
			<p>
				Questions about these Terms or an invoice: email{" "}
				<a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>.
			</p>
		),
	},
]

export default function Terms() {
	return (
		<LegalDocument
			title="Terms of Service"
			intro={
				<p>
					Please read these Terms carefully. They explain how we work with clients,
					how invoices and payments work, and who owns what we build.
				</p>
			}
			sections={sections}
		/>
	)
}
