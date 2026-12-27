import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const WHATSAPP_NUMBER = "0115 926 218"; // Replace with the client's WhatsApp number, country code included.

export default function QuoteForm() {
	const [sent, setSent] = useState(false);
	const [form, setForm] = useState({
		name: "",
		phone: "",
		email: "",
		service: "Finishing & Fit-Out",
		location: "",
		details: "",
	});
	const update = (key: keyof typeof form, value: string) =>
		setForm((old) => ({ ...old, [key]: value }));
	const submit = (e: React.FormEvent) => {
		e.preventDefault();
		const message = [
			"Hello, I would like to request a construction quote.",
			`Name: ${form.name}`,
			`Phone: ${form.phone}`,
			`Email: ${form.email || "Not provided"}`,
			`Service: ${form.service}`,
			`Project location: ${form.location}`,
			`Project details: ${form.details || "To be discussed"}`,
		].join("\\n");
		window.open(
			`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
			"_blank",
			"noopener,noreferrer",
		);
		setSent(true);
	};
	return (
		<form className="quote-form" onSubmit={submit}>
			{sent && (
				<div className="form-success">
					<CheckCircle2 size={18} /> Your enquiry is ready in WhatsApp. Please
					send the message to complete your request.
				</div>
			)}
			<div className="form-two">
				<label>
					Full name
					<input
						required
						value={form.name}
						onChange={(e) => update("name", e.target.value)}
						placeholder="Your name"
					/>
				</label>
				<label>
					Phone number
					<input
						required
						type="tel"
						value={form.phone}
						onChange={(e) => update("phone", e.target.value)}
						placeholder="+254 ..."
					/>
				</label>
			</div>
			<div className="form-two">
				<label>
					Email address <span>(optional)</span>
					<input
						type="email"
						value={form.email}
						onChange={(e) => update("email", e.target.value)}
						placeholder="you@example.com"
					/>
				</label>
				<label>
					Service required
					<select
						value={form.service}
						onChange={(e) => update("service", e.target.value)}
					>
						<option>Finishing & Fit-Out</option>
						<option>Civil Works</option>
						<option>Building Construction</option>
						<option>Gold Leaching Plant Works</option>
						<option>Renovations & Repairs</option>
						<option>Other</option>
					</select>
				</label>
			</div>
			<label>
				Project location
				<input
					required
					value={form.location}
					onChange={(e) => update("location", e.target.value)}
					placeholder="Town, county or site location"
				/>
			</label>
			<label>
				Tell us about your project
				<textarea
					rows={4}
					value={form.details}
					onChange={(e) => update("details", e.target.value)}
					placeholder="Describe the work, approximate size and expected timeline..."
				/>
			</label>
			<button className="button button-primary form-submit" type="submit">
				Send enquiry on WhatsApp <ArrowUpRight size={18} />
			</button>
			<p className="form-note">
				Your details are used only to respond to this project enquiry.
			</p>
		</form>
	);
}
