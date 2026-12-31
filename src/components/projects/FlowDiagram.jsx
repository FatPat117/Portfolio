import { DiagramIcon } from "./ProjectDiagram";

function FlowNode({ node, position }) {
	return (
		<div className="flow-node" data-symbol={node.symbol}>
			{position && <span>{String(position).padStart(2, "0")}</span>}
			<DiagramIcon symbol={node.symbol} />
			<strong>{node.label}</strong>
		</div>
	);
}

export default function FlowDiagram({ flow, dependencies }) {
	const { nodes, branchAfter = nodes.length } = flow;
	const sequence = nodes.slice(0, branchAfter);
	const branches = nodes.slice(branchAfter);
	const labels = list => list.map(node => node.label);
	const relation = dependencies ? "depends on" : "sends a copy to";
	const description = labels(sequence).join(" → ") +
		(branches.length ? ` ${relation} ${labels(branches).join(" and ")}` : "");

	return (
		<div className="flow-diagram" role="img" aria-label={description}>
			{sequence.map((node, i) => (
				<div className="flow-step" key={i}>
					<FlowNode node={node} position={!dependencies && i + 1} />
				</div>
			))}
			{branches.length > 0 && (
				<div className="flow-branches">
					{branches.map(node => (
						<div className="flow-target" key={node.label}>
							<FlowNode node={node} />
						</div>
					))}
				</div>
			)}
		</div>
	);
}
