import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projectPath } from "../../data/projects";
import ProjectCover from "./ProjectCover";
import { ProjectLinks, TechList } from "./ProjectMeta";

export default function ProjectCard({ project, category }) {
	const { slug, title, team, headline, tags } = project;

	return (
		<article className="project-card">
			<ProjectCover project={project} />
			<div className="project-info">
				<p className="card-meta">{project.category}{team && " · " + project.status}</p>
				<h3>
					<Link className="project-link" id={`open-${slug}`} to={projectPath(category, project)}>
						{title}<ArrowRight size={22} aria-hidden="true" />
					</Link>
				</h3>
				<p className="card-summary">{headline}</p>
				<TechList tags={tags} />
				<ProjectLinks project={project} />
			</div>
		</article>
	);
}
