import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import usePageTitle from "./usePageTitle";

export default function NotFoundPage() {
	usePageTitle("Page not found");
	return (
		<div className="missing-page">
			<p className="eyebrow">Error 404</p>
			<h1>Page not found<span>.</span></h1>
			<p>This address doesn’t match a page in my portfolio.</p>
			<Link className="pill primary" to="/projects">Browse projects <ArrowRight size={16} /></Link>
		</div>
	);
}
