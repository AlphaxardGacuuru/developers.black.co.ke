import type { Metadata } from "next"
import LegalDocument, { type LegalSection } from "@/components/legal/legal-document"
import { LEGAL } from "@/lib/legal"

export const metadata: Metadata = {
	title: `Privacy Policy | ${LEGAL.appName}`,
}

const sections: LegalSection[] = [
	{
		id: "who-we-are",
		title: "Who we are",
		body: (
			<p>
				{LEGAL.appName} is operated by {LEGAL.operator} in Kenya. We are the data
				controller for the personal data described in this policy, and we process
				it in line with the Data Protection Act, 2019 and its regulations. For
				anything about your data, email{" "}
				<a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
			</p>
		),
	},
	{
		id: "data-we-collect",
		title: "Data we collect",
		body: (
			<>
				<p>
					<strong>Account data:</strong> your name, email address, phone number,
					password (stored only as a secure hash), profile photo and account type.
					Client accounts are usually created by us from the details you give us
					when we start working together.
				</p>
				<p>
					<strong>Billing data:</strong> invoices and their line items, payments
					(including M-Pesa references you give us), credit notes, withholding tax
					and other deductions, and the business details that appear on them.
				</p>
				<p>
					<strong>Messages:</strong> emails, calls and WhatsApp messages you send
					us about a project, and the project information you share.
				</p>
				<p>
					<strong>Usage and device data:</strong> IP address, browser and device
					type, and log in sessions.
				</p>
			</>
		),
	},
	{
		id: "how-we-use",
		title: "How we use your data and our legal bases",
		body: (
			<ul>
				<li>
					<strong>To work with you and bill you</strong> (performance of our
					contract with you): running your Portal account, preparing and emailing
					invoices and credit notes, recording payments and replying to you.
				</li>
				<li>
					<strong>To keep the Portal safe</strong> (legitimate interests):
					securing accounts, preventing fraud and abuse, fixing errors and
					monitoring performance.
				</li>
				<li>
					<strong>To meet legal obligations:</strong> keeping financial and tax
					records, including withholding tax, and responding to lawful requests.
				</li>
			</ul>
		),
	},
	{
		id: "sharing",
		title: "Who we share data with",
		body: (
			<>
				<p>
					We do not sell your personal data. We share it only with service
					providers who process it on our behalf under contract, and only as needed:
				</p>
				<ul>
					<li>Mailgun, to send emails such as invoices and password resets;</li>
					<li>
						our hosting provider, and Laravel Nightwatch for error and performance
						monitoring.
					</li>
				</ul>
				<p>
					Payments you make by M-Pesa are handled by Safaricom under its own
					terms and privacy policy. Our fonts are served from our own servers, so
					loading the site does not send your data to a font provider.
				</p>
				<p>
					We may also disclose data to the Kenya Revenue Authority or other
					authorities when required by law, a court order or a lawful request,
					or to protect our rights.
				</p>
			</>
		),
	},
	{
		id: "transfers",
		title: "Transfers outside Kenya",
		body: (
			<p>
				Some of our providers store or process data outside Kenya, for example in
				the European Union or the United States. When we transfer data abroad we
				do so in line with Part VI of the Data Protection Act, 2019, relying on
				providers that offer appropriate safeguards for personal data.
			</p>
		),
	},
	{
		id: "retention",
		title: "How long we keep data",
		body: (
			<ul>
				<li>
					Account data: for as long as we work together and your account is open.
					When it is closed we delete or anonymise it, except where we must keep
					it.
				</li>
				<li>
					Invoices, payments, credit notes and deductions: up to 7 years, to meet
					tax and accounting obligations.
				</li>
				<li>
					Session and security logs: up to 12 months, unless needed to
					investigate an incident.
				</li>
				<li>Backups are overwritten on a rolling basis.</li>
			</ul>
		),
	},
	{
		id: "security",
		title: "How we protect your data",
		body: (
			<p>
				We use encryption in transit (HTTPS), hashed passwords, access controls and
				monitoring to protect your data. No system is perfectly secure. If a breach
				is likely to put you at risk, we will notify you and the Office of the Data
				Protection Commissioner as the law requires.
			</p>
		),
	},
	{
		id: "rights",
		title: "Your rights",
		body: (
			<>
				<p>Under the Data Protection Act, 2019 you have the right to:</p>
				<ul>
					<li>be informed of how your data is used;</li>
					<li>access the personal data we hold about you;</li>
					<li>have inaccurate or misleading data corrected;</li>
					<li>have your data deleted;</li>
					<li>object to or restrict processing of your data;</li>
					<li>receive your data in a portable format; and</li>
					<li>withdraw consent where we rely on it.</li>
				</ul>
				<p>
					You can update your profile in Settings. For anything else, email{" "}
					<a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. We will
					respond within the time the law requires. Some records, such as invoices,
					must be kept even if you ask us to delete them. If you are not satisfied,
					you can complain to the Office of the Data Protection Commissioner at{" "}
					<a
						href="https://www.odpc.go.ke"
						target="_blank"
						rel="noreferrer">
						www.odpc.go.ke
					</a>
					.
				</p>
			</>
		),
	},
	{
		id: "cookies",
		title: "Cookies and local storage",
		body: (
			<>
				<p>
					We use only the cookies and browser storage needed to run the Portal:
				</p>
				<ul>
					<li>session and security (XSRF) cookies that keep you logged in;</li>
					<li>your appearance (light or dark) and sidebar preferences;</li>
					<li>
						copies of your Portal data saved in your browser's local storage so
						pages load quickly; and
					</li>
					<li>an offline cache of the site's pages kept by its service worker.</li>
				</ul>
				<p>
					We do not use analytics, advertising or third-party tracking cookies.
					You can clear cookies and site data in your browser at any time, which
					will log you out. On a shared computer, log out when you finish.
				</p>
			</>
		),
	},
	{
		id: "children",
		title: "Children",
		body: (
			<p>
				Our services are for businesses and adults. We do not knowingly collect
				personal data from anyone under 18.
			</p>
		),
	},
	{
		id: "changes",
		title: "Changes to this policy",
		body: (
			<p>
				We may update this policy from time to time. We will post the new version
				here and update the date above. For material changes we will also notify
				you by email.
			</p>
		),
	},
]

export default function Privacy() {
	return (
		<LegalDocument
			title="Privacy Policy"
			intro={
				<p>
					This policy explains what personal data {LEGAL.appName} collects when
					you use our website and client portal or work with us, why, who we share
					it with and the rights you have over it.
				</p>
			}
			sections={sections}
		/>
	)
}
