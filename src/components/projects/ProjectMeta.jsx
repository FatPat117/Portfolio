import { Link, useLocation } from "react-router-dom";
import { Network, ArrowDown, ArrowUpRight, Github } from "lucide-react";
import { sourceUrl, viewSearch } from "../../data/projects";

export function TechList({ tags }) {
	return (
		<ul className="tech-list" aria-label="Technologies">
			{tags.map(tag => <li key={tag}>{tag}</li>)}
		</ul>
	);
}

export function SourceReference({ project, path, children }) {
	if (project.sourceUnavailable) return <span className="source-ref">{children}</span>;
	return (
		<a className="source-ref" href={sourceUrl(project, path)} target="_blank" rel="noopener noreferrer">
			{children}
		</a>
	);
}

export function ProjectLinks({ project, detail = false }) {
	const { title, githubUrl, demoUrl, team } = project;
	const { search } = useLocation();
	return (
		<div className={detail ? "detail-actions" : "card-actions"}>
			{detail && !team && (
				<Link className="pill primary" to={{ search: viewSearch(search), hash: "#architecture" }}>
					System map <ArrowDown size={16} />
				</Link>
			)}
			{detail && !team && (
				<Link className="pill" to={{ search, hash: "#engineering" }}>
					<Network size={16} /> Technical guide
				</Link>
			)}
			{project.sourceUnavailable ? (
				<span className="source-notice">Source not publicly accessible</span>
			) : (
				<a className={detail ? "pill ink" : undefined} href={githubUrl}
					aria-label={`${title} on GitHub`} target="_blank" rel="noopener noreferrer">
					<Github size={16} /> GitHub
				</a>
			)}
			{demoUrl && (
				<a className={detail ? "pill" : undefined} href={demoUrl}
					aria-label={`${title} live demo`} target="_blank" rel="noopener noreferrer">
					Live demo <ArrowUpRight size={16} />
				</a>
			)}
		</div>
	);
}
