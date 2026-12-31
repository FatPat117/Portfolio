import { ArrowLeft, ArrowRight, ArrowUpRight, FileCode2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ProjectViews from "../components/projects/ProjectViews";
import ProjectGallery from "../components/projects/ProjectGallery";
import ProjectCover from "../components/projects/ProjectCover";
import { ProjectLinks, SourceReference, TechList } from "../components/projects/ProjectMeta";
import useProjectQuery from "../components/projects/useProjectQuery";
import { filterProjects, findProject, nextProject, projectPath } from "../data/projects";
import NotFoundPage from "./NotFoundPage";
import usePageTitle from "./usePageTitle";

function ProjectInsight({ project }) {
	const files = [...new Set(project.architecture.map(item => item.path))];
	const references = files.length > 1 ? [files[0], files.at(-1)] : files;

	return (
		<section className="project-insight" aria-labelledby="insight-title">
			<div>
				<h2 id="insight-title">Engineering notes</h2>
				<p className="detail-copy">{project.insight}</p>
			</div>
			<div className="source-links">
				<h3>Related files</h3>
				{references.map(path => (
					<SourceReference key={path} project={project} path={path}>
						<FileCode2 size={18} /> <span>{path}</span> {!project.sourceUnavailable && <ArrowUpRight size={16} />}
					</SourceReference>
				))}
			</div>
		</section>
	);
}

function ProjectOverview({ project }) {
	const { category, view } = useProjectQuery(project);
	const { slug, title, team, tint, headline, desc, tags, status } = project;
	const list = filterProjects(category);
	const next = nextProject(slug, category);
	const number = String(list.indexOf(project) + 1).padStart(2, "0");
	const catalog = projectPath(category);
	const label = category === "All" ? "All projects" : `${category} projects`;
	usePageTitle(title);

	return (
		<article className="project-detail" style={{ "--tint": tint }}>
			<nav className="project-trail" aria-label="Project collection">
				<Link id="back-to-collection" to={catalog}><ArrowLeft size={17} /> {label}</Link>
				<span>{number} / {String(list.length).padStart(2, "0")}</span>
			</nav>
			<div className="project-intro">
				<div>
					<p className="eyebrow">{project.category}{team && " · Team project"}</p>
					<h1>{title}<span>.</span></h1>
					<h2>{headline}</h2>
					<p className="detail-copy">{desc}</p>
					<TechList tags={tags} />
					<ProjectLinks project={project} detail />
				</div>
				<figure>
					{project.shots.length
						? <ProjectGallery project={project} />
						: <ProjectCover project={project} detail />}
					<figcaption>{status}</figcaption>
				</figure>
			</div>
			{!team && (
				<ProjectViews project={project} category={category} view={view}>
					<ProjectInsight project={project} />
				</ProjectViews>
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
