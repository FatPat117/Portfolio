import {
	FileCode2, Braces, Atom, FileType2, Wind, PanelsTopLeft, Server,
	Route, Database, Hexagon, GitBranch, Container, Figma, Code2,
} from "lucide-react";
import { useState } from "react";
import FilterRow from "./FilterRow";

const skills = [
	// Frontend
	{ name: "HTML/CSS", icon: FileCode2, category: "Frontend" },
	{ name: "JavaScript", icon: Braces, category: "Frontend" },
	{ name: "React", icon: Atom, category: "Frontend" },
	{ name: "TypeScript", icon: FileType2, category: "Frontend" },
	{ name: "Tailwind CSS", icon: Wind, category: "Frontend" },
	{ name: "Next.js", icon: PanelsTopLeft, category: "Frontend" },

	// Backend
	{ name: "Node.js", icon: Server, category: "Backend" },
	{ name: "Express", icon: Route, category: "Backend" },
	{ name: "MongoDB", icon: Database, category: "Backend" },
	{ name: "GraphQL", icon: Hexagon, category: "Backend" },

	// Tools
	{ name: "Git/GitHub", icon: GitBranch, category: "Tools" },
	{ name: "Docker", icon: Container, category: "Tools" },
	{ name: "Figma", icon: Figma, category: "Tools" },
	{ name: "VS Code", icon: Code2, category: "Tools" },
];

const categories = ["All", "Frontend", "Backend", "Tools"];

export default function SkillSection() {
	const [category, setCategory] = useState("All");
	const visible = skills.filter(skill => category === "All" || skill.category === category);

	return (
		<section tabIndex={-1} className="home-section" id="skills" aria-labelledby="skills-title">
			<div className="section-heading">
				<h2 id="skills-title">Skills & tools</h2>
				<FilterRow label="Filter skills" options={categories} selected={category} onSelect={setCategory} />
			</div>
			<ul className="skill-grid">
				{visible.map(skill => (
					<li key={skill.name}>
						<skill.icon size={28} strokeWidth={1.6} aria-hidden="true" />
						{skill.name}
					</li>
				))}
			</ul>
		</section>
	);
}
