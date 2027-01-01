import { useEffect, useRef, useState } from "react";
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

// Direct loads share the "default" key, even across different project URLs.
function scrollKey({ key, pathname, search, hash }) {
	return key === "default" ? pathname + search + hash : key;
}

export default function PageLayout() {
	const [homeCategory, setHomeCategory] = useState("All");
	const location = useLocation();
	const action = useNavigationType();
	const previous = useRef(location);
	const focusByEntry = useRef(new Map());

	useEffect(() => {
		const from = previous.current;
		previous.current = location;
		if (from.key === location.key) return;

		// ScrollRestoration owns the viewport. Restore keyboard focus independently.
		const saved = action === "POP" && focusByEntry.current.get(location.key);
		const target = saved && document.getElementById(saved);
		if (action === "REPLACE") focusByEntry.current.delete(from.key);
		if (target) {
			target.focus({ preventScroll: true });
		} else if (location.hash || from.pathname !== location.pathname) {
			const anchor = document.getElementById(location.hash.slice(1));
			(anchor || document.getElementById("main")).focus({ preventScroll: true });
		}
	}, [location, action]);

	return (
		<>
			<a className="skip-link" href="#main">Skip to content</a>
			<Navbar />
			<main className="shell" id="main" tabIndex={-1} onFocusCapture={event => {
				if (event.target.id && event.target.matches("a, button")) {
					focusByEntry.current.set(location.key, event.target.id);
				}
			}}>
				<Outlet context={{ homeCategory, setHomeCategory }} />
			</main>
			<Footer />
			<ScrollRestoration getKey={scrollKey} />
		</>
	);
}
