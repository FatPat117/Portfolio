import { useState } from "react";
import { DiagramResult } from "./ProjectDiagram";
import { presetInput, simulate } from "../../data/simulations";
import FlowControls from "./FlowControls";
import FlowDiagram from "./FlowDiagram";
import "./flow.css";

function FlowBreakdown({ flow }) {
	if (flow.tracks) {
		const longest = Math.max(...flow.tracks.map(track => track.seconds));
		return (
			<ul className="flow-bars" aria-label="Album tracks">
				{flow.tracks.map(({ title, seconds }) => (
					<li key={title} style={{ "--ratio": seconds / longest }}>
						{title} <span>{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
					</li>
				))}
			</ul>
		);
	}
	if (flow.allocation) {
		return (
			<ul className="flow-bars" aria-label="Seller subtotals after discount">
				{flow.allocation.map(({ price, share, net }, i) => (
					<li key={i} style={{ "--ratio": price ? net / price : 0 }}>
						Seller {String.fromCharCode(65 + i)} <span>{price} − {share} = {net}</span>
					</li>
				))}
			</ul>
		);
	}
	return null;
}

export default function FlowSimulator({ project }) {
	const [input, setInput] = useState(() => presetInput(project));
	const { scenarios, control, focus, slug } = project;
	const flow = simulate(project, input);
	const dependencies = slug === "microservices";

	return (
		<section className="flow-panel" id="flow" tabIndex={-1} aria-labelledby="flow-title">
			<div className="flow-kicker">
				<span>{dependencies ? "Dependencies" : "Flow"} / {String(scenarios.length).padStart(2, "0")} scenarios</span>
				<span>{dependencies ? "Docker Compose" : "Local simulation"}</span>
			</div>
			<h2 id="flow-title">{focus}</h2>
			<div className="flow-presets" role="group" aria-label="Select a scenario">
				{scenarios.map((scenario, i) => (
					<button key={scenario.name} aria-pressed={flow.index === i}
						onClick={() => setInput(presetInput(project, i))}>
						{scenario.name}
					</button>
				))}
			</div>
			<div className="flow-inputs">
				<FlowControls control={control} input={input} update={setInput} />
				<output>{flow.sample}</output>
			</div>
			<FlowDiagram key={flow.index} flow={flow} dependencies={dependencies} />
			<FlowBreakdown flow={flow} />
			<DiagramResult project={project} title={flow.result} detail={flow.detail} path={flow.source} />
		</section>
	);
}
