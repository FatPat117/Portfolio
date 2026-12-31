import { useState } from "react";
import icons from "../../data/project-icons.json";
import "./project-card.css";

// The second component connects to the other three in these architecture maps.
const positions = [[102, 190], [300, 190], [498, 105], [498, 275]];

function ArchitectureCover({ project }) {
	const { architecture, mapTitle, tint } = project;
	return (
		<svg className="project-cover diagram" viewBox="0 0 600 360" role="img"
			aria-label={`${mapTitle}. ${architecture.map(node => node.label).join(", ")}`}>
			<text x="24" y="38" fontFamily="Mono, monospace" fontSize="17" fill="white">{mapTitle}</text>
			<path d="M102 190H399V105H498M399 190V275H498" fill="none" stroke={tint}
				strokeWidth="2.5" strokeDasharray="6 5" />
			{architecture.map(({ label, symbol }, i) => {
				const [x, y] = positions[i];
				const lines = label.length > 12 ? label.split(" ") : [label];
				return (
					<g key={label} transform={`translate(${x} ${y})`}>
						<rect x="-82" y="-58" width="164" height="116" rx="17"
							fill={i === 1 ? tint : "#0b142b"} stroke={i === 1 ? tint : "#76849e"} />
						<path d={icons[symbol]} transform="translate(-16 -42) scale(1.35)" fill="none"
							stroke={i === 1 ? "#0b142b" : tint} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
						{lines.map((line, j) => (
							<text key={j} textAnchor="middle" y={lines.length === 1 ? 27 : 16 + j * 24}
								fontSize="21" fontWeight="700" fill={i === 1 ? "#0b142b" : "white"}>{line}</text>
						))}
					</g>
				);
			})}
		</svg>
	);
}

export default function ProjectCover({ project, detail = false }) {
	const { cover, shots, tint, title } = project;
	const phone = !detail && project.phoneCover;
	const [failed, setFailed] = useState(false);
	const [hidePhone, setHidePhone] = useState(false);
	if (project.category === "Backend" && project.section === "Portfolio" && project.architecture?.length === positions.length) {
		return <ArchitectureCover project={project} />;
	}
	const kind = shots.length ? "screen" : "artwork";

	return (
		<div className={`project-cover ${kind}`} style={{ "--tint": tint }}>
			{failed ? <span>{title}</span> : (
				<>
					<img {...cover} loading={detail ? "eager" : "lazy"} onError={() => setFailed(true)} />
					{phone && !hidePhone && (
						<img className="phone" {...phone} loading="lazy"
							onError={() => setHidePhone(true)} />
					)}
				</>
			)}
		</div>
	);
}
