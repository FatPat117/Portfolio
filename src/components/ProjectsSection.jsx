import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { categories, filterProjects, homeProjects, projectPath } from "../data/projects";
import FilterRow from "./FilterRow";
import ProjectCard from "./projects/ProjectCard";

export default function ProjectsSection({ category, onFilter }) {
	const projects = filterProjects(category, homeProjects);

	return (
		<section tabIndex={-1} className="home-section work" id="projects" aria-labelledby="work-title">
			<div className="section-heading">
				<h2 id="work-title">
					Selected work
					<sup aria-live="polite" aria-atomic="true">
						{String(projects.length).padStart(2, "0")}<span className="sr-only"> projects</span>
					</sup>
				</h2>
				<FilterRow label="Filter projects" options={categories} selected={category} onSelect={onFilter} />
			</div>
			<div className="project-grid">
				{projects.map(project => <ProjectCard key={project.slug} project={project} category={category} />)}
			</div>
			<div className="work-more">
				<Link className="pill ink" id="browse-projects" to={projectPath(category)}>
					{category === "All" ? "View all projects" : `View all ${category} projects`}
					<ArrowRight size={16} />
				</Link>
			</div>
		</section>
	);
}
