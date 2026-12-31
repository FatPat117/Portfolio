export default function FilterRow({ label, options, selected, onSelect, counts }) {
	return (
		<div className="filter-row" role="group" aria-label={label}>
			{options.map(option => (
				<button key={option} id={counts ? `filter-${option}` : undefined} aria-pressed={selected === option} onClick={() => onSelect(option)}>
					{option}{counts && <sup aria-hidden="true">{counts[option]}</sup>}
				</button>
			))}
		</div>
	);
}
