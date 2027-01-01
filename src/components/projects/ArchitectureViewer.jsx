import { Fragment, useState, useSyncExternalStore } from "react";
import { DiagramIcon, DiagramResult } from "./ProjectDiagram";

const stackedMap = window.matchMedia("(max-width: 850px)");

function subscribe(resize) {
	stackedMap.addEventListener("change", resize);
	return () => stackedMap.removeEventListener("change", resize);
}

// Each column divides the same height into equal rows. Join their centers.
function Connections({ from, to, selected }) {
	return (
		<div className="map-wires" aria-hidden="true">
			<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
				{from.map((node, i) => {
					const start = (i + .5) * 100 / from.length;
					return to.map((target, j) => {
						if (!node.links[target.id]) return null;
						const end = (j + .5) * 100 / to.length;
						return (
							<path key={node.id + "-" + target.id} vectorEffect="non-scaling-stroke"
								className={node === selected || target === selected ? "active" : undefined}
								d={`M0 ${start} C46 ${start} 54 ${end} 100 ${end}`} />
						);
					});
				})}
			</svg>
			{to.map((target, j) => {
				const inputs = from.filter(node => node.links[target.id]);
				return inputs.length > 0 && (
					<i key={target.id} className={inputs.includes(selected) || selected === target ? "active" : undefined}
						style={{ top: (j + .5) * 100 / to.length + "%" }} />
				);
			})}
		</div>
	);
}

function ComponentInfo({ project, selected }) {
	return (
		<div id="component-info">
			<DiagramResult project={project} title={selected.label} detail={selected.body} path={selected.path} />
			<ul className="map-links" aria-label={selected.label + " connections"}>
				{project.architecture.map(node => {
					const incoming = node.links[selected.id];
					const relation = incoming || selected.links[node.id];
					return relation && (
						<li key={node.id}>
							{incoming ? node.label : selected.label} → {incoming ? selected.label : node.label} <span>· {relation}</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

export default function ArchitectureViewer({ project }) {
	const { architecture, mapSummary } = project;
	const layers = [...new Set(architecture.map(node => node.layer))];
	const columns = layers.map(layer => architecture.filter(node => node.layer === layer));
	const [choice, setChoice] = useState(null);
	const stacked = useSyncExternalStore(subscribe, () => stackedMap.matches);
	const selected = choice ?? (stacked ? null : columns[1][0]);
	const info = selected && <ComponentInfo project={project} selected={selected} />;

	function select(event, node) {
		setChoice(stacked && node === selected ? null : node);
		if (stacked) {
			// Collapsing a preceding row can move this button outside the viewport.
			const button = event.currentTarget;
			requestAnimationFrame(() => button.scrollIntoView({ block: "nearest" }));
		}
	}

	return (
		<section className="flow-panel architecture-panel" id="architecture" tabIndex={-1} aria-labelledby="architecture-title">
			<div className="flow-kicker"><span>{project.title}</span><span>Select a component</span></div>
			<h2 id="architecture-title">System architecture</h2>
			<p className="map-summary">{mapSummary}</p>
			<div className="component-map" role="group" aria-label="System components">
				{layers.map((layer, index) => (
					<Fragment key={layer}>
						{index > 0 && !stacked && (
							<Connections from={columns[index - 1]} to={columns[index]} selected={selected} />
						)}
						<div className="map-layer">
							<h3><span>0{index + 1}</span> {layer}</h3>
							<div className="map-rows">
								{columns[index].map(node => {
									const neighbors = architecture.filter(target => node.links[target.id]);
									return (
										<div className="map-row" key={node.id}>
											<button className="map-node"
												aria-pressed={stacked ? undefined : selected === node}
												aria-expanded={stacked ? selected === node : undefined}
												onClick={event => select(event, node)}
												aria-controls={!stacked || selected === node ? "component-info" : undefined}>
												<DiagramIcon symbol={node.symbol} />
												<span>
													<strong>{node.label}</strong>
													<small>{node.subtitle}</small>
													{stacked && neighbors.length > 0 && (
														<small className="map-targets">→ {neighbors.map(n => n.label).join(" · ")}</small>
													)}
												</span>
											</button>
											{stacked && selected === node && info}
										</div>
									);
								})}
							</div>
						</div>
					</Fragment>
				))}
			</div>
			{!stacked && info}
		</section>
	);
}
