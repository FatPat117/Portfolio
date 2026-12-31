import { useNavigate } from "react-router-dom";
import FilterRow from "../components/FilterRow";
import ProjectCard from "../components/projects/ProjectCard";
import useProjectQuery from "../components/projects/useProjectQuery";
import { categories, filterProjects, projectPath } from "../data/projects";
import usePageTitle from "./usePageTitle";
import "./projects.css";

const counts = Object.fromEntries(categories.map(category => [category, filterProjects(category).length]));
const groups = { Portfolio: "Portfolio", Additional: "More projects" };

export default function Projects() {
	const navigate = useNavigate();
	const { category } = useProjectQuery();
	const projects = filterProjects(category);
	usePageTitle(category === "All" ? "Projects" : `${category} projects`);

	function select(option) {
		if (option !== category) navigate(projectPath(option), { preventScrollReset: true });
	}

	return (
		<div className="catalog">
			<div className="catalog-heading">
				<div>
					<p className="eyebrow">Engineering portfolio</p>
					<h1>Projects<span>.</span></h1>
				</div>
				<FilterRow label="Filter projects" options={categories} counts={counts} selected={category} onSelect={select} />
			</div>
			<p className="sr-only" role="status">{projects.length} projects · {category}</p>
			{Object.entries(groups).map(([section, name]) => {
				const list = projects.filter(p => p.section === section);
				if (!list.length) return null;

				return (
					<section key={section} className="collection" aria-label={name}>
						<h2>{name} <sup>{String(list.length).padStart(2, "0")}</sup></h2>
						<div className="project-grid">
							{list.map(project => <ProjectCard key={project.slug} project={project} category={category} />)}
						</div>
					</section>
				);
			})}
		</div>
	);
}
