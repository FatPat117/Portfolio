import { Link } from "react-router-dom";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import StackIllustration from "./StackIllustration";

export default function HeroSection({ onBrowse }) {
	return (
		<section tabIndex={-1} id="hero" className="hero" aria-labelledby="hero-title">
			<div>
				<p className="eyebrow">Full-stack developer</p>
				<h1 id="hero-title">Tan Phat<span>.</span></h1>
				<p className="lead">
					I build real-time web apps, from music players and interview rooms to the APIs behind them.
				</p>
				<div className="hero-actions">
					<Link className="pill primary" to="/#projects" onClick={() => onBrowse("All")}>
						View projects <ArrowDown size={16} />
					</Link>
					<Link className="pill" to="/#projects" onClick={() => onBrowse("Backend")}>
						Explore APIs <ArrowDownRight size={16} />
					</Link>
				</div>
			</div>
			<StackIllustration />
		</section>
	);
}
