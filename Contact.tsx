import { useState } from "react";
import { profile as p, services, packages } from "./content";
export const mail = `mailto:${p.email}?subject=${encodeURIComponent(p.subject)}`;
export default function Contact({ choice }: { choice: string }) {
	const [draft, set] = useState(""),
		[method, change] = useState("Email"),
		[message, status] = useState("");
	return (
		<section id="Contact" className="split">
			<div>
				<small>Contact</small>
				<h2>Let’s build something useful.</h2>
				<a className="btn" href={mail}>
					Contact via Email
				</a>
				<p>
					<a href={mail}>{p.email}</a>
					<br />
					<a href={`tel:${p.phone.replaceAll(" ", "")}`}>{p.phone}</a>
				</p>
			</div>
			<form
				onChange={() => {
					set("");
					status("");
				}}
				onSubmit={(e) => {
					e.preventDefault();
					const data = new FormData(e.currentTarget);
					if (data.get("website")) return;
					const body = Array.from(data)
						.filter(([k, v]) => k !== "website" && String(v).trim())
						.map(([k, v]) => `${k}: ${String(v).trim()}`)
						.join("\n");
					set(body);
					try {
						window.location.href = `${mail}&body=${encodeURIComponent(body)}`;
						status(
							"Draft prepared. Send it in your email app, or copy the text below if nothing opened.",
						);
					} catch {
						status("Could not open email. Copy the draft below.");
					}
				}}
			>
				<input hidden tabIndex={-1} name="website" autoComplete="off" />
				<label>
					Full name
					<input
						required
						name="Name"
						autoComplete="name"
						pattern=".*\S.*"
						maxLength={70}
					/>
				</label>
				<label>
					Email address
					<input
						type="email"
						required
						name="Email"
						autoComplete="email"
						maxLength={100}
					/>
				</label>
				<label>
					Company (optional)
					<input name="Company" maxLength={80} />
				</label>
				<label>
					Service required
					<select required name="Service" defaultValue={choice}>
						<option value="">Choose a service</option>
						{[...services, ...packages].map(([s]) => (
							<option key={s}>{s}</option>
						))}
						<option>Help me decide</option>
					</select>
				</label>
				<label className="wide">
					Project description
					<textarea
						required
						name="Project"
						rows={4}
						maxLength={800}
						onChange={(e) =>
							e.target.setCustomValidity(
								e.target.value.trim().length < 10
									? "Describe your project in at least 10 characters."
									: "",
							)
						}
					/>
				</label>
				<label>
					Budget range (optional)
					<input name="Budget" maxLength={50} />
				</label>
				<label>
					Timeline (optional)
					<input name="Timeline" maxLength={60} />
				</label>
				<label>
					Preferred contact
					<select name="Reply via" onChange={(e) => change(e.target.value)}>
						<option>Email</option>
						<option>Phone</option>
					</select>
				</label>
				{method === "Phone" && (
					<label>
						Phone number
						<input required type="tel" name="Phone" pattern="[+0-9 \-]{7,20}" />
					</label>
				)}
				<div className="wide">
					<p>
						This opens your email app. You review and send the draft. This site
						stores no inquiry data.
					</p>
					<button className="btn" type="submit">
						Open Email Draft ↗
					</button>
					<p role="status">{message}</p>
					{draft && (
						<textarea
							aria-label="Email draft"
							readOnly
							rows={7}
							value={draft}
						/>
					)}
				</div>
			</form>
		</section>
	);
}
