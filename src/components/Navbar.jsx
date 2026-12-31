import { Link, useLocation, useSearchParams } from "react-router-dom";
import { filterProjects, projectPath } from "../data/projects";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
	const [open, setOpen] = useState(false);
	const trigger = useRef(null);
	const { pathname } = useLocation();
	const [params] = useSearchParams();
	const category = pathname.startsWith("/projects") ? params.get("category") : "All";

	function handleKey(event) {
		if (open && event.key === "Escape") {
			setOpen(false);
			trigger.current.focus();
		}
	}

	return (
		<header className="site-header">
			<nav className="shell site-nav" aria-label="Main" onKeyDown={handleKey}
				onBlur={event => {
					if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
				}}>
				<Link className="brand" to="/#hero" onClick={() => setOpen(false)}>
					<svg viewBox="0 0 38 32" aria-hidden="true">
						<path d="M0 2H23L20 9H13L6 30H0L7 9H0Z M24 2H30C42 2 38 21 26 21H22L19 30H12L19 10H26L24 15H27C31 15 33 8 29 8H22Z"/>
					</svg>
					Pitachiti
				</Link>
				<ThemeToggle />
				<button className="icon-button menu-toggle" ref={trigger} aria-expanded={open}
					aria-controls="site-links" aria-label={open ? "Close menu" : "Open menu"}
					onClick={() => setOpen(!open)}>
					{open ? <X size={20} /> : <Menu size={20} />}
				</button>
				<div id="site-links" className="site-links" data-open={open} onClick={() => setOpen(false)}>
					<Link to="/#projects">Work</Link>
					<Link className="catalog-link" to={projectPath(category)} aria-current={pathname === "/projects" ? "page" : undefined}>
						Projects <span>{filterProjects("All").length}</span>
					</Link>
					<Link to="/#about">About</Link>
					<Link to="/#skills">Skills</Link>
					<a href="https://github.com/FatPat117" target="_blank" rel="noopener noreferrer">
						GitHub <ArrowUpRight size={15} />
					</a>
					<Link className="pill ink" to="/#contact">Get in touch <ArrowUpRight size={16} /></Link>
				</div>
			</nav>
		</header>
	);
}
