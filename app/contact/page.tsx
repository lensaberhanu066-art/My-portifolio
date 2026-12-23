"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import SectionHeading from "../../components/SectionHeading";
import { socialLinks } from "../../lib/data/site";
import { FaGithub, FaInstagram, FaLinkedin, FaTelegram } from "react-icons/fa";

const iconMap = {
	GitHub: FaGithub,
	LinkedIn: FaLinkedin,
	Instagram: FaInstagram,
	Telegram: FaTelegram,
} as const;

export default function Contact() {
	const [sent, setSent] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState("");

	async function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setIsSubmitting(true);
		setError("");

		const form = e.currentTarget;
		const formData = new FormData(form);

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: formData.get("name"),
					email: formData.get("email"),
					message: formData.get("message"),
					website: formData.get("website"),
				}),
			});

			const result = (await response.json()) as { error?: string; retryAfterSec?: number };
			if (!response.ok) {
				if (response.status === 429 && result.retryAfterSec) {
					throw new Error(`Too many attempts. Try again in ${result.retryAfterSec} seconds.`);
				}
				throw new Error(result.error ?? "Unable to send your message.");
			}

			setSent(true);
			form.reset();
		} catch (submissionError) {
			setError(submissionError instanceof Error ? submissionError.message : "Unable to send your message.");
		} finally {
			setIsSubmitting(false);
		}
	}

	return (
		<div className="mx-auto max-w-5xl px-6 py-16">
			<RevealOnScroll>
				<SectionHeading
					title="Contact"
					subtitle="Want to work together? Send me a message or connect via social media."
				/>
			</RevealOnScroll>

			<div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
				<RevealOnScroll>
					<form
						className="card-interactive mt-8 p-6"
						onSubmit={handleSubmit}
						noValidate
						aria-busy={isSubmitting}
					>
						{sent ? (
							<div
								className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-6 text-center"
								role="status"
								aria-live="polite"
								aria-atomic="true"
							>
								<p className="font-medium text-foreground">Message sent!</p>
								<p className="mt-1 text-sm text-muted">Thanks for reaching out — I&apos;ll get back to you soon.</p>
							</div>
						) : (
							<>
								<label className="block">
									<span className="text-sm text-foreground">Name</span>
									<input name="name" className="input-field" placeholder="Your name" required minLength={2} maxLength={100} />
								</label>
								<label className="mt-4 block">
									<span className="text-sm text-foreground">Email</span>
									<input name="email" type="email" className="input-field" placeholder="you@example.com" required maxLength={254} />
								</label>
								<label className="mt-4 block">
									<span className="text-sm text-foreground">Message</span>
									<textarea name="message" className="input-field" rows={5} placeholder="Hi..." required minLength={10} maxLength={5000} />
								</label>
								<label className="sr-only" aria-hidden="true">
									Website
									<input name="website" tabIndex={-1} autoComplete="off" />
								</label>
								{isSubmitting && (
									<p className="sr-only" role="status" aria-live="polite">
										Sending your message.
									</p>
								)}
								{error && (
									<p className="mt-4 text-sm text-red-400" role="alert">
										{error}
									</p>
								)}
								<button
									type="submit"
									disabled={isSubmitting}
									className="btn-primary mt-6 w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
								>
									{isSubmitting ? "Sending..." : "Send Message"}
								</button>
							</>
						)}
					</form>
				</RevealOnScroll>

				<RevealOnScroll>
					<div className="mt-8 space-y-4">
						<h3 className="text-lg font-semibold text-foreground">Connect With Me</h3>
						<p className="text-sm text-muted">Or reach out directly through these platforms:</p>
						<div className="grid grid-cols-1 gap-3">
							{socialLinks.map((social) => {
								const Icon = iconMap[social.platform as keyof typeof iconMap];
								return (
									<Link
										key={social.platform}
										href={social.href}
										target="_blank"
										rel="noreferrer"
										className="group card-interactive flex items-center gap-3 p-4 transition-all duration-300 hover:scale-[1.02]"
									>
										<span className="text-2xl text-primary">{Icon ? <Icon /> : null}</span>
										<div className="flex-1">
											<p className="font-medium text-foreground transition-colors group-hover:text-primary">{social.platform}</p>
											<p className="text-sm text-muted transition-colors group-hover:text-accent">{social.username}</p>
										</div>
										<span className="text-lg transition-transform group-hover:translate-x-1">→</span>
									</Link>
								);
							})}
						</div>
					</div>
				</RevealOnScroll>
			</div>
		</div>
	);
}
