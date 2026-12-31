function Layer({ y, face, edge, children }) {
	return (
		<g className="stack-layer">
			<g transform={`matrix(.81 .405 -.81 .405 292 ${y})`}>
				{[14, 10, 6, 2].map(offset => (
					<rect key={offset} x={-131 + offset} y={-131 + offset} width="262" height="262"
						rx="22" fill={edge} stroke={edge} strokeWidth="4" />
				))}
				<rect x="-131" y="-131" width="262" height="262" rx="22" fill={face} stroke="white" strokeWidth="2" />
				{children}
			</g>
		</g>
	);
}

function Processor() {
	return (
		<>
			{[0, 90, 180, 270].map(angle => (
				<g key={angle} transform={`rotate(${angle})`} stroke="#b7caff" fill="none" strokeWidth="1.5">
					{Array.from({ length: 11 }, (_, i) => (
						<g key={i}>
							<path d={`M${i * 8 - 40} 52v10l${i * 5 - 25} 21v29`} />
							<circle cx={i * 13 - 65} cy="113" r="2.5" fill="#bdccff" />
						</g>
					))}
				</g>
			))}
			<rect x="-55" y="-55" width="110" height="110" rx="14" fill="#102baf" stroke="white" strokeWidth="2" />
			<rect x="-47" y="-47" width="94" height="94" rx="10" fill="url(#chip)" stroke="#a3bcff" />
		</>
	);
}

function Interface() {
	return (
		<>
			<rect x="-105" y="-103" width="210" height="206" rx="13" fill="#ffffffad" stroke="white" strokeWidth="3" />
			<path d="M-105 -70h210" stroke="#859dee" strokeWidth="2" />
			{[0, 1, 2].map(i => <circle key={i} cx={-88 + i * 13} cy="-86" r="4" fill="#2952e5" />)}
			<rect x="-89" y="-54" width="42" height="139" rx="5" fill="#d1dfff" />
			{Array.from({ length: 7 }, (_, i) => (
				<rect key={i} x="-82" y={-42 + i * 16} width={i % 3 ? 21 : 28} height="5" rx="2" fill="#90aaf6" />
			))}
			<rect x="-32" y="-54" width="120" height="72" rx="7" fill="url(#chip)" />
			<path d="M-24 6L-5 -13L10 -3L32 -31L49 -19L76 -42" fill="none" stroke="white" strokeWidth="4" />
			{[-32, 10, 52].map(x => (
				<g key={x}>
					<rect x={x} y="32" width="35" height="34" rx="6" fill="#9db5ff" />
					<rect x={x} y="72" width="26" height="5" rx="2" fill="#7795ff" />
				</g>
			))}
		</>
	);
}

export default function StackIllustration() {
	return (
		<div className="stack-art">
			<svg viewBox="0 0 600 449" role="img" aria-label="Three layers of a web app — interface, API and data">
				<defs>
					<linearGradient id="chip" x2="1" y2="1">
						<stop stopColor="#628aff" /><stop offset="1" stopColor="#1038ed" />
					</linearGradient>
					<linearGradient id="glass" x2=".75" y2="1">
						<stop stopColor="#eef6ff" /><stop offset=".8" stopColor="#bdceff" />
						<stop offset="1" stopColor="#90b6ff" />
					</linearGradient>
					<radialGradient id="floor">
						<stop stopColor="#153ac7" stopOpacity=".33" /><stop offset="1" stopColor="#153ac7" stopOpacity="0" />
					</radialGradient>
				</defs>
				<ellipse cx="292" cy="344" rx="240" ry="110" fill="url(#floor)" />
				<path stroke="#8395c9" strokeDasharray="4 5" fill="none" d="M91 120v200M493 120v200M292 10v428M28 188L530 439M62 430L573 174" />
				<Layer y={307} face="#192e67" edge="#0b1944">
					{Array.from({ length: 9 }, (_, i) => (
						<g key={i} transform={`translate(${(i % 3 - 1) * 77} ${(Math.floor(i / 3) - 1) * 77})`}>
							<rect x="-32" y="-32" width="64" height="64" rx="9" fill="#263e85" stroke="#91b1ff" strokeWidth="2" />
							<path d="M-20 -15h40M-20 -5h29M-20 5h40M-20 15h29" stroke="#92adff" strokeWidth="4" />
						</g>
					))}
				</Layer>
				<Layer y={215} face="url(#chip)" edge="#1532bb"><Processor /></Layer>
				<Layer y={122} face="url(#glass)" edge="#799cf5"><Interface /></Layer>
				<path d="M405 96l44 -42h92M115 226l-35 -36H6M415 329l40 42h96" fill="none" stroke="#6682d9" />
				<g fill="#345eff" stroke="white" strokeWidth="2">
					<circle cx="405" cy="96" r="5" /><circle cx="115" cy="226" r="5" /><circle cx="415" cy="329" r="5" />
				</g>
				<g fill="var(--muted)" fontFamily="Mono, monospace" fontSize="13">
					<text x="451" y="46">01 / UI</text><text x="5" y="182">02 / API</text><text x="463" y="364">03 / DATA</text>
				</g>
			</svg>
		</div>
	);
}
