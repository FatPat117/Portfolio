function Toggle({ label, checked, onChange }) {
	return (
		<label>
			<input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
			{label}
		</label>
	);
}

export default function FlowControls({ control, input, update }) {
	if (!control) return null;
	if (control.type === "checks") {
		return control.labels.map((label, i) => (
			<Toggle key={label} label={label} checked={input.checks[i]} onChange={value => {
				const checks = input.checks.map((checked, j) => i === j ? value : checked);
				update({ checks });
			}} />
		));
	}
	if (control.type === "voucher") {
		if (control.scenario !== input.index) return null;
		const total = control.subtotals.reduce((sum, price) => sum + price, 0);
		return (
			<label className="flow-slider">
				{control.label}
				<input type="range" min="0" max={total} value={input.amount}
					onChange={e => update({ ...input, amount: e.target.valueAsNumber })} />
				<b aria-hidden="true">{input.amount}</b>
			</label>
		);
	}
	if (control.type === "layout") {
		if (control.scenario !== input.index) return null;
		return (
			<>
				<Toggle label="Grid view" checked={input.grid} onChange={grid => update({ ...input, grid })} />
				<Toggle label="Dark theme" checked={input.dark} onChange={dark => update({ ...input, dark })} />
				<div className="store-sample" aria-hidden="true" data-grid={input.grid} data-dark={input.dark}>
					<i /><i /><i />
				</div>
			</>
		);
	}

	const options = control.type === "album"
		? [...control.albums.map(album => album.title), ...control.other]
		: control.choices;
	return (
		<>
			<label>
				{control.label}
				<select value={input.choice} onChange={e => update({ ...input, choice: Number(e.target.value) })}>
					{options.map((option, i) => <option key={option} value={i}>{option}</option>)}
				</select>
			</label>
			{control.type === "transcript" && input.choice === 0 && (
				<Toggle label="Text present" checked={input.hasText}
					onChange={hasText => update({ ...input, hasText })} />
			)}
		</>
	);
}
