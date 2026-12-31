import { ArrowUpRight } from "lucide-react";
import icons from "../../data/project-icons.json";
import { SourceReference } from "./ProjectMeta";

export function DiagramIcon({ symbol }) {
	return (
		<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor"
			strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
			<path d={icons[symbol]} />
		</svg>
	);
}

export function DiagramResult({ project, title, detail, path }) {
	return (
		<div className="flow-result">
			<div aria-live="polite" aria-atomic="true">
				<h3>{title}</h3>
				<p>{detail}</p>
			</div>
			<SourceReference project={project} path={path}>
				{project.sourceUnavailable ? "Source file" : <>View source <ArrowUpRight size={17} /></>}
				<code>{path}</code>
			</SourceReference>
		</div>
	);
}
