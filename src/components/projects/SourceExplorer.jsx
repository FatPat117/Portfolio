import { ArrowUpRight, Plus } from "lucide-react";
import { SourceReference, TechList } from "./ProjectMeta";

export default function SourceExplorer({ project }) {
	return (
		<section className="source-explorer" aria-labelledby="source-title">
			<div>
				<p className="eyebrow">Implementation</p>
				<h2 id="source-title">Inside the code</h2>
				<p className="detail-copy">{project.insight}</p>
				<TechList tags={project.tags} />
			</div>
			<div className="source-steps">
				{project.steps.map(({ label, detail, path }, index) => (
					<details key={label} open={index === 0}>
						<summary>
							<span>{String(index + 1).padStart(2, "0")}</span>
							<strong>{label}<code>{path.split("/").at(-1)}</code></strong>
							<Plus size={18} aria-hidden="true" />
						</summary>
						<p>{detail}</p>
						<SourceReference project={project} path={path}>
							<code>{path}</code> {!project.sourceUnavailable && <ArrowUpRight size={17} />}
						</SourceReference>
					</details>
				))}
			</div>
		</section>
	);
}
