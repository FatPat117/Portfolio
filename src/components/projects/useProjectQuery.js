import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { normalizeProjectQuery } from "../../data/projects";

export default function useProjectQuery(project) {
	const { search, hash } = useLocation();
	const navigate = useNavigate();
	const { category, view } = normalizeProjectQuery(search, project, hash);

	useEffect(() => {
		// Keep explicit, supported views for shared links, including after reload.
		const params = new URLSearchParams(search);
		if (category === "All") params.delete("category");
		else params.set("category", category);
		if (!view || params.get("view") !== view) params.delete("view");
		else params.set("view", view);
		const next = params.size ? "?" + params : "";
		if (search !== next) navigate({ search: next, hash }, { replace: true, preventScrollReset: true });
	}, [search, hash, navigate, category, view, project]);

	return { category, view };
}
