import { ArrowUpRight, Mail, Phone } from "lucide-react";

export default function ContactSection() {
	return (
		<section tabIndex={-1} className="contact-panel" id="contact" aria-labelledby="contact-title">
			<div>
				<p className="eyebrow">Contact</p>
				<h2 id="contact-title">Get in touch<span>.</span></h2>
				<div className="socials">
					<a href="https://www.facebook.com/ngtanphat1107" target="_blank" rel="noopener noreferrer">
						Facebook <ArrowUpRight size={16} />
					</a>
					<a href="https://www.linkedin.com/in/nguy%E1%BB%85n-t%E1%BA%A5n-ph%C3%A1t-8718622b6/" target="_blank" rel="noopener noreferrer">
						LinkedIn <ArrowUpRight size={16} />
					</a>
				</div>
			</div>
			<div className="contact-links">
				<a href="mailto:ntphat110705@gmail.com"><Mail size={20} />ntphat110705@gmail.com</a>
				<a href="tel:+84915846339"><Phone size={20} />+84915846339</a>
			</div>
		</section>
	);
}
