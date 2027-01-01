// Scenarios 1 and 2 represent the two failed checks, in input order.
// The product repository checks shop ownership for both publish and unpublish.
export function checkScenario(control, checks) {
	const failed = control.priority.find((index) => !checks[index]);
	return failed === undefined ? 0 : failed + 1;
}

export function allocateVoucher(subtotals, amount) {
	const total = subtotals.reduce((sum, price) => sum + price, 0);
	const discount = Math.max(0, Math.min(total, Math.floor(amount)));
	const shares = subtotals.map(price => total ? Math.floor(discount * price / total) : 0);
	let remaining = discount - shares.reduce((sum, share) => sum + share, 0);
	for (let i = shares.length - 1; i >= 0 && remaining > 0; i--) {
		const extra = Math.min(remaining, subtotals[i] - shares[i]);
		shares[i] += extra;
		remaining -= extra;
	}
	return subtotals.map((price, i) => ({ price, share: shares[i], net: price - shares[i] }));
}

export function albumRequest(project, selection) {
	const { albums } = project.control;
	const album = albums[selection];
	if (!album) return project.scenarios[selection - albums.length + 1];
	const count = album.tracks.length;
	const total = albums.reduce((sum, item) => sum + item.tracks.length, 0);
	return {
		...project.scenarios[0],
		tracks: album.tracks,
		result: count + " tracks · " + album.title,
		sample: count + " of " + total + " tracks",
		detail: `GET /api/albums/album-${selection + 1} returns the ${count} tracks in ${album.title}. The complete fallback catalog has ${total} tracks across ${albums.length} albums.`,
	};
}

// The demo uses a single-word wildcard, not the full broker binding language.
export function topicDelivery(project, routingKey) {
	const binding = project.control.binding;
	const scenario = project.scenarios[2];
	const words = routingKey.split(".");
	const pattern = binding.split(".");
	const matches = pattern.length === words.length && pattern.every((word, i) =>
		word === "*" ? words[i].length > 0 : words[i] === word
	);
	return {
		...scenario,
		matches,
		sample: routingKey + (matches ? " matches " : " does not match ") + binding,
		nodes: matches ? scenario.nodes : [
			...scenario.nodes.slice(0, 2),
			{ label: "Key mismatch", symbol: "stop" },
			{ label: "Queue skipped", symbol: "stop" },
		],
		result: matches ? "Delivered to the bound queue" : "No delivery to this queue",
		detail: `The example queue is bound to ${binding}. It ${matches ? "receives" : "skips"} the message with routing key ${routingKey}.`,
	};
}

// Presets and manual changes share the same inputs. Derive the active case from them.
export function presetInput({ control }, index = 0) {
	switch (control?.type) {
		case "checks":
			return { checks: control.presets[index] };
		case "album":
			return { choice: index === 0 ? 0 : control.albums.length + index - 1 };
		case "routing":
			return { choice: index };
		case "transcript":
			return { choice: index, hasText: true };
		case "voucher":
			return { index, amount: control.initial };
		case "layout":
			return { index, grid: false, dark: false };
		default:
			return { index };
	}
}

export function simulate(project, input) {
	const { control, scenarios } = project;
	const { choice, checks, amount } = input;
	let index = input.index;

	switch (control?.type) {
		case "checks":
			index = checkScenario(control, checks);
			break;
		case "album":
			index = Math.max(0, choice - control.albums.length + 1);
			return { index, ...albumRequest(project, choice) };
		case "routing":
			if (choice >= 2) return { index: 2, ...topicDelivery(project, control.choices[choice]) };
			index = choice;
			break;
		case "voucher": {
			if (index !== control.scenario) break;
			const allocation = allocateVoucher(control.subtotals, amount);
			const total = allocation.reduce((sum, item) => sum + item.price, 0);
			const net = allocation.reduce((sum, item) => sum + item.net, 0);
			return {
				index, ...scenarios[index], allocation,
				sample: `${total} − ${total - net} = ${net} before shipping`,
				result: `${net} before shipping`,
			};
		}
		case "layout": {
			if (index !== control.scenario) break;
			const layout = input.grid ? "Grid view" : "List view";
			return {
				index, ...scenarios[index],
				sample: layout + (input.dark ? " · Dark" : " · Light"),
				nodes: scenarios[index].nodes.map((node, i) => i === 2 ? { ...node, label: layout, symbol: input.grid ? "grid" : "list" } : node),
			};
		}
		case "transcript":
			index = choice;
			if (index === 0 && !input.hasText) {
				return {
					index, ...scenarios[index],
					nodes: [scenarios[index].nodes[0], { label: "Empty text", symbol: "file" },
						{ label: "Filter", symbol: "filter" }, { label: "Ignore event", symbol: "stop" }],
					sample: "Empty final transcript",
					result: "No new line",
					detail: "The listener ignores a final transcript with no text.",
				};
			}
			break;
	}
	return { index, ...scenarios[index] };
}
