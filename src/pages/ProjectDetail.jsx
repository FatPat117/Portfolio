import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import EngineeringGuide from "../components/projects/EngineeringGuide";
import ProjectViews from "../components/projects/ProjectViews";
import ProjectGallery from "../components/projects/ProjectGallery";
import ProjectCover from "../components/projects/ProjectCover";
import { ProjectLinks, TechList } from "../components/projects/ProjectMeta";
import useProjectQuery from "../components/projects/useProjectQuery";
import { filterProjects, findProject, nextProject, projectPath } from "../data/projects";
import NotFoundPage from "./NotFoundPage";
import usePageTitle from "./usePageTitle";

function ProjectOverview({ project }) {
	const { category, view } = useProjectQuery(project);
	const { slug, title, team, tint, headline, desc, tags, status } = project;
	const list = filterProjects(category);
	const next = nextProject(slug, category);
	const number = String(list.indexOf(project) + 1).padStart(2, "0");
	const catalog = projectPath(category);
	const label = category === "All" ? "All projects" : `${category} projects`;
	const showMedia = team || project.shots.length > 0;
	const actions = (
		<>
			<TechList tags={tags} />
			<ProjectLinks project={project} detail />
		</>
	);
	usePageTitle(title);

	return (
		<article className="project-detail" style={{ "--tint": tint }}>
			<nav className="project-trail" aria-label="Project collection">
				<Link id="back-to-collection" to={catalog}><ArrowLeft size={17} /> {label}</Link>
				<span>{number} / {String(list.length).padStart(2, "0")}</span>
			</nav>
			<div className={showMedia ? "project-intro" : "project-intro compact-intro"}>
				<div>
					<p className="eyebrow">{project.category}{team && " · Team project"}</p>
					<h1>{title}<span>.</span></h1>
					<h2>{project.mapTitle || headline}</h2>
					<p className="detail-copy">{project.overview || desc}</p>
					{showMedia && actions}
				</div>
				{showMedia ? (
					<figure>
						{project.shots.length
							? <ProjectGallery project={project} />
							: <ProjectCover project={project} detail />}
						<figcaption>{status}</figcaption>
					</figure>
				) : (
					<div>
						<p className="project-status">{status}</p>
						{actions}
					</div>
				)}
			</div>
			{!team && (
				<>
					<ProjectViews project={project} category={category} view={view} />
					<EngineeringGuide project={project} />
				</>
			)}
			<nav className="project-pager" aria-label="Project navigation">
				<Link to={catalog}><ArrowLeft size={17} /> {label}</Link>
				<Link id="next-project" to={projectPath(category, next)} rel="next">
					<span>Next</span> {next.title} <ArrowRight size={20} />
				</Link>
			</nav>
		</article>
	);
}

export default function ProjectDetail() {
	const { slug } = useParams();
	const project = findProject(slug);
	return project ? <ProjectOverview project={project} key={slug} /> : <NotFoundPage />;
}
