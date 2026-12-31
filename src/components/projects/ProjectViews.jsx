import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigationType } from "react-router-dom";
import { Check, Code2, GitBranch, Link2, Network } from "lucide-react";
import { projectPath, projectViews, viewSearch } from "../../data/projects";
import ArchitectureViewer from "./ArchitectureViewer";
import FlowSimulator from "./FlowSimulator";
import SourceExplorer from "./SourceExplorer";
import "./views.css";

const modes = {
	flow: { icon: GitBranch, label: "Flow" },
	architecture: { icon: Network, label: "Architecture" },
	source: { icon: Code2, label: "Source" },
};

function CopyLink({ path }) {
	const [status, setStatus] = useState("idle");
	const url = new URL(path, window.location.origin).href;

	useEffect(() => {
		if (status !== "copied") return;
		const timer = setTimeout(() => setStatus("idle"), 2200);
		return () => clearTimeout(timer);
	}, [status]);

	async function copy() {
		try {
			await navigator.clipboard.writeText(url);
			setStatus("copied");
		} catch {
			setStatus("manual");
		}
	}

	return (
		<>
			<button className="copy-view" onClick={copy}>
				{status === "copied" ? <Check size={18} /> : <Link2 size={18} />}
				<span role="status">{status === "copied" ? "Copied" : "Copy link"}</span>
			</button>
			{status === "manual" && (
				<label className="manual-copy">
					Copy this link
					<textarea rows={3} readOnly value={url} autoFocus onFocus={event => event.target.select()} />
				</label>
			)}
		</>
	);
}

export default function ProjectViews({ project, category, view, children }) {
	const { search, hash } = useLocation();
	const nav = useRef(null);
	const action = useNavigationType();

	useEffect(() => {
		// Open shared views below the gallery without overriding a restored scroll position.
		if (hash || new URLSearchParams(search).get("view") !== view) return;
		const belowFold = nav.current.getBoundingClientRect().top > window.innerHeight * .4;
		if (window.scrollY === 0 || (action === "PUSH" && belowFold)) nav.current.scrollIntoView();
	}, [action, hash, search, view]);

	return (
		<div className="project-views">
			<nav ref={nav} className="view-nav" aria-label="Project views">
				<div>
					{projectViews.map(mode => {
						const { icon: Icon, label } = modes[mode];
						return (
							<Link key={mode} id={`view-${mode}`} to={{ search: viewSearch(search, mode) }}
								preventScrollReset aria-current={view === mode ? "page" : undefined}>
								<Icon size={17} />
								{mode === "flow" && project.slug === "microservices" ? "Dependencies" : label}
							</Link>
						);
					})}
				</div>
				<CopyLink key={view} path={projectPath(category, project, view)} />
			</nav>
			<div hidden={view !== "flow"}>
				<FlowSimulator project={project} />
				{children}
			</div>
			<div hidden={view !== "architecture"}><ArchitectureViewer project={project} /></div>
			<div hidden={view !== "source"}><SourceExplorer project={project} /></div>
		</div>
	);
}
