import { useState } from "react";
import { DiagramIcon, DiagramResult } from "./ProjectDiagram";

function Connection({ label }) {
	return <span className="map-wire"><span>{label}</span></span>;
}

export default function ArchitectureViewer({ project }) {
	const { architecture, connections, mapTitle } = project;
	const [entry, hub, ...branches] = architecture;
	const [selected, setSelected] = useState(hub);

	function node(part) {
		return (
			<button className="map-node" aria-pressed={selected === part}
				onClick={() => setSelected(part)} aria-controls="component-info">
				<DiagramIcon symbol={part.symbol} />
				{part.label}
			</button>
		);
	}

	return (
		<section className="flow-panel architecture-panel" aria-labelledby="architecture-title">
			<div className="flow-kicker"><span>Component map</span><span>Select a component</span></div>
			<h2 id="architecture-title">{mapTitle}</h2>
			<div className="component-map" role="group" aria-label="System components">
				{node(entry)}
				<Connection label={connections[0]} />
				{node(hub)}
				<div className="map-branches">
					{branches.map((part, index) => (
						<div className="map-branch" key={part.label}>
							<span className="sr-only">{hub.label}</span>
							<Connection label={connections[index + 1]} />
							{node(part)}
						</div>
					))}
				</div>
			</div>
			<div id="component-info">
				<DiagramResult project={project} title={selected.label} detail={selected.body} path={selected.path} />
			</div>
		</section>
	);
}
