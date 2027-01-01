import { ArrowDown, ArrowRight, ArrowUpRight, CornerDownRight, FileCode2, Package, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { SourceReference } from "./ProjectMeta";
import "./engineering.css";

const number = index => String(index + 1).padStart(2, "0");

function Jump({ id, children }) {
	const { search } = useLocation();
	return <Link to={{ search, hash: "#" + id }}>{children}</Link>;
}

function Sequence({ flow, index, project }) {
	const { actors } = project.engineering;
	const dependencies = project.slug === "microservices";
	const Steps = dependencies ? "ul" : "ol";
	const id = "sequence-" + (index + 1);
	return (
		<section className="sequence" id={id} aria-labelledby={id + "-title"} tabIndex={-1}>
			<header>
				<h3 id={id + "-title"}>{number(index)} / {flow.label}</h3>
				<code>{flow.caption}</code>
			</header>
			<p className="detail-copy">{flow.goal}</p>
			<figure className="guide-example">
				<figcaption>{dependencies ? "Configuration · selected dependencies" : "Illustrative example · selected fields"}</figcaption>
				<div>
					{flow.example.map(({ label, content }) => (
						<div key={label}><h4>{label}</h4><pre>{content}</pre></div>
					))}
				</div>
			</figure>
			<aside className="case-alternative">
				<h4>{flow.alternative.condition}</h4>
				<p>{flow.alternative.result}</p>
			</aside>
			<div className="sequence-grid" style={{ "--lanes": actors.length }}>
				<div className="sequence-legend" aria-hidden="true">
					<div>{actors.map(actor => <span key={actor.name}>{actor.name}</span>)}</div>
					<span>{dependencies ? "Declared dependencies" : "Implementation"} · {flow.steps.length} {dependencies ? "links" : "steps"}</span>
				</div>
				<Steps>
					{flow.steps.map(({ source, target, label, body, file, symbol, phase }, i) => (
						<li key={label}>
							{phase && <div className="sequence-phase">{phase}</div>}
							<div className="sequence-lines" aria-hidden="true">
								<span className={source === target ? "local" : source < target ? "" : "reverse"} style={{
									left: ((Math.min(source, target) + .5) / actors.length * 100) + "%",
									width: source === target ? undefined : (Math.abs(target - source) / actors.length * 100) + "%",
								}}><b>{number(i)}</b></span>
							</div>
							<div className="step-copy">
								<div className="step-pair">
									{number(i)} · {actors[source].name}
									{source === target ? " · Local operation" : <>
										<ArrowRight size={15} aria-hidden="true" />
										<span className="sr-only">{dependencies ? "depends on " : "to "}</span>{actors[target].name}
									</>}
								</div>
								<h4>{label}</h4>
								<p>{body}</p>
								<Jump id={"file-" + Object.keys(project.engineering.files).indexOf(file)}>
									<CornerDownRight size={14} aria-hidden="true" />{symbol}
								</Jump>
							</div>
						</li>
					))}
				</Steps>
			</div>
		</section>
	);
}

function FileMap({ project }) {
	const entries = Object.entries(project.engineering.files);
	return (
		<section className="guide-part" id="code-map" tabIndex={-1} aria-labelledby="files-title">
			<p className="eyebrow">Repository · {entries.length} files</p>
			<h3 id="files-title">Code structure</h3>
			<p className="detail-copy">Files behind the diagrams, grouped by directory.
				{!project.sourceUnavailable && " Links open the public branch, which may differ from the local version shown here."}</p>
			<ul className="file-map">
				{entries.map(([path, { symbols }], index) => ({ path, symbols, index }))
					.sort((a, b) => a.path.localeCompare(b.path))
					.map(({ path, symbols, index }) => (
						<li key={path} id={"file-" + index} tabIndex={-1}>
							<SourceReference project={project} path={path}>
								<FileCode2 size={18} aria-hidden="true" />
								<code>{path.slice(0, path.lastIndexOf("/") + 1)}<strong>{path.split("/").at(-1)}</strong></code>
								{!project.sourceUnavailable && <ArrowUpRight size={16} aria-hidden="true" />}
							</SourceReference>
							<div>{symbols.map(symbol => <code key={symbol}>{symbol}</code>)}</div>
						</li>
					))}
			</ul>
		</section>
	);
}

function Dependencies({ project }) {
	return (
		<section className="guide-part" id="packages" tabIndex={-1} aria-labelledby="packages-title">
			<p className="eyebrow">Package manifests</p>
			<h3 id="packages-title">Dependencies</h3>
			<p className="detail-copy">Direct packages and version ranges as declared in each manifest. Expand a group to see the full list.</p>
			{project.engineering.manifests.map(({ path, dependencies, devDependencies }) => (
				<div className="manifest" key={path}>
					<h4><Package size={21} aria-hidden="true" />{path}</h4>
					{[["dependencies", dependencies], ["devDependencies", devDependencies]].map(([group, packages]) =>
						packages && (
							<details key={group}>
								<summary>{group} · {Object.keys(packages).length}<Plus size={18} aria-hidden="true" /></summary>
								<dl>{Object.entries(packages).map(([name, version]) => (
									<div key={name}><dt>{name}</dt><dd>{version}</dd></div>
								))}</dl>
							</details>
						)
					)}
				</div>
			))}
		</section>
	);
}

export default function EngineeringGuide({ project }) {
	const { actors, flows, exceptions, tradeoff } = project.engineering;
	return (
		<section className="engineering" id="engineering" aria-labelledby="engineering-title" tabIndex={-1}>
			<div className="guide-intro">
				<div>
					<p className="eyebrow">{project.slug === "microservices" ? "Infrastructure" : "Use cases"}</p>
					<h2 id="engineering-title">{project.engineering.question}</h2>
					<p className="detail-copy">{project.insight}</p>
				</div>
				<nav aria-label="Technical sections">
					{flows.map((flow, i) => <Jump key={flow.label} id={"sequence-" + (i + 1)}>{flow.label}<ArrowDown size={16} /></Jump>)}
					<Jump id="boundaries">Edge cases<ArrowDown size={16} /></Jump>
					<Jump id="code-map">Code structure<ArrowDown size={16} /></Jump>
					<Jump id="packages">Dependencies<ArrowDown size={16} /></Jump>
				</nav>
			</div>
			<dl className="actor-list">
				{actors.map(({ name, role }, index) => (
					<div key={name}><dt><span>{number(index)}</span>{name}</dt><dd>{role}</dd></div>
				))}
			</dl>
			{flows.map((flow, i) => <Sequence key={flow.label} flow={flow} index={i} project={project} />)}
			<section className="guide-part guide-limits" id="boundaries" tabIndex={-1} aria-labelledby="limits-title">
				<div>
					<p className="eyebrow">Engineering notes</p>
					<h3 id="limits-title">{tradeoff.label}</h3>
					<p className="detail-copy">{tradeoff.body}</p>
				</div>
				<dl>
					{exceptions.map(({ label, body }) => <div key={label}><dt>{label}</dt><dd>{body}</dd></div>)}
				</dl>
			</section>
			<FileMap project={project} />
			<Dependencies project={project} />
			<Jump id="engineering">Back to guide ↑</Jump>
		</section>
	);
}
