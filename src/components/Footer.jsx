import { Link, useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";

export default function Footer() {
	const { pathname, search } = useLocation();
	return (
		<footer className="shell site-footer">
			<span>© {new Date().getFullYear()} Nguyen Tan Phat</span>
			<Link to={pathname === "/" ? "/#hero" : pathname + search + "#main"}>Back to top <ArrowUp size={16} /></Link>
		</footer>
	);
}
