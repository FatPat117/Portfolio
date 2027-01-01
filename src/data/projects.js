import projects from "./projects.json" with { type: "json" };

export const categories = ["All", "Frontend", "Backend", "Fullstack"];
export const projectViews = ["architecture", "flow", "source"];

export const homeProjects = projects.filter((project) => project.section === "Portfolio");

export function findProject(slug) {
	return projects.find((project) => project.slug === slug);
}

export function filterProjects(category, collection = projects) {
	if (!categories.includes(category) || category === "All") return collection;
	return collection.filter((project) => project.category === category);
}

export function normalizeProjectQuery(search, project, hash = "") {
	const params = new URLSearchParams(search);
	const requested = params.get("category");
	const category = categories.includes(requested) && (!project || project.category === requested)
		? requested : "All";
	const view = params.get("view");
	if (!project || project.team) return { category, view: null };
	const fallback = hash === "#flow" ? "flow" : "architecture";
	return { category, view: projectViews.includes(view) ? view : fallback };
}

export function viewSearch(search, view) {
	const params = new URLSearchParams(search);
	if (projectViews.includes(view)) params.set("view", view);
	else params.delete("view");
	return params.size ? "?" + params : "";
}

export function nextProject(slug, category = "All") {
	const current = findProject(slug);
	if (!current) return undefined;
	const list = filterProjects(category === current.category ? category : "All");
	return list[(list.indexOf(current) + 1) % list.length];
}

export function sourceUrl(project, path) {
	const segments = path.split("/");
	const type = segments.at(-1).includes(".") ? "blob" : "tree";
	return [project.githubUrl, type, "HEAD", ...segments.map(encodeURIComponent)].join("/");
}

export function projectPath(category = "All", project, view) {
	const params = new URLSearchParams();
	if (category !== "All" && categories.includes(category) && (!project || project.category === category)) {
		params.set("category", category);
	}
	if (project && !project.team && projectViews.includes(view)) params.set("view", view);
	const path = project ? `/projects/${project.slug}` : "/projects";
	return params.size ? `${path}?${params}` : path;
}
