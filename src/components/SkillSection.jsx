import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const skills = [
	// Frontend
	{ name: "HTML/CSS", icon: "/html-css.jpg", category: "frontend" },
	{ name: "JavaScript", icon: "/JavaScript.png", category: "frontend" },
	{ name: "React", icon: "/react.jpg", category: "frontend" },
	{ name: "TypeScript", icon: "/typescript.png", category: "frontend" },
	{ name: "Tailwind CSS", icon: "/tailwind.png", category: "frontend" },
	{ name: "Next.js", icon: "/nextjs.png", category: "frontend" },

	// Backend
	{ name: "Node.js", icon: "/nodejs.png", category: "backend" },
	{ name: "Express", icon: "/express.png", category: "backend" },
	{ name: "MongoDB", icon: "/mongodb.png", category: "backend" },
	{ name: "GraphQL", icon: "/graphql.png", category: "backend" },

	// Tools
	{ name: "Git/GitHub", icon: "/git-github.png", category: "tools" },
	{ name: "Docker", icon: "/docker.png", category: "tools" },
	{ name: "Figma", icon: "/figma.png", category: "tools" },
	{ name: "VS Code", icon: "/vscode.png", category: "tools" },
];

const categories = ["all", "frontend", "backend", "tools"];

const sectionVariants = {
	hidden: { opacity: 0, y: 50 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.6, ease: "easeOut" },
	},
};

const staggerContainer = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.06 },
	},
};

const cardVariant = {
	hidden: { opacity: 0, y: 30, scale: 0.95 },
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.4, ease: "easeOut" },
	},
};

const SkillSection = () => {
	const [selectedCategory, setSelectedCategory] = useState("all");
	const filteredSkills = skills.filter((skill) => {
		if (selectedCategory === "all") return true;
		return skill.category === selectedCategory;
	});

	return (
		<motion.section
			id="skills"
			className="py-24 px-4 relative bg-slate-100 dark:bg-transparent"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.2 }}
			variants={sectionVariants}
		>
			<div className="container mx-auto max-w-6xl">
				<motion.h2
					className="text-3xl md:text-4xl font-bold mb-4 text-center text-slate-900 dark:text-white"
					variants={sectionVariants}
				>
					My{" "}
					<span className="text-purple-600 dark:text-purple-400">Skills</span>
				</motion.h2>
				<motion.p
					className="text-center text-slate-500 dark:text-white/50 mb-12 max-w-xl mx-auto"
					variants={sectionVariants}
				>
					Technologies and tools I work with to bring ideas to life.
				</motion.p>

				<motion.div
					className="flex flex-wrap justify-center items-center gap-3 mb-12"
					variants={staggerContainer}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.3 }}
				>
					{categories.map((category, idx) => (
						<motion.button
							key={idx}
							variants={cardVariant}
							className={`cursor-pointer capitalize px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 border ${
								selectedCategory === category
									? "bg-purple-600 dark:bg-purple-500 text-white border-purple-600 dark:border-purple-500 shadow-lg shadow-purple-500/25"
									: "bg-white dark:bg-white/5 text-slate-600 dark:text-white/70 border-slate-200 dark:border-white/10 dark:backdrop-blur-sm hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/20"
							}`}
							onClick={() => setSelectedCategory(category)}
						>
							{category}
						</motion.button>
					))}
				</motion.div>

				<motion.div
					className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
					variants={staggerContainer}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.1 }}
				>
					{filteredSkills.map((skill) => (
						<motion.div
							key={skill.name}
							variants={cardVariant}
							className="group bg-white shadow-md dark:shadow-none dark:bg-white/5 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-xl p-4 flex flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-purple-500/10 hover:bg-slate-50 dark:hover:bg-white/10 hover:border-purple-300 dark:hover:border-purple-500/30"
						>
							<div className="w-12 h-12 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-white/5 group-hover:bg-slate-200 dark:group-hover:bg-white/10 transition-all duration-300">
								<img
									src={skill.icon}
									alt={skill.name}
									className="w-10 h-10 object-contain"
								/>
							</div>
							<span className="text-sm font-medium text-slate-800 dark:text-white/80 group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-300 text-center">
								{skill.name}
							</span>
						</motion.div>
					))}
				</motion.div>
			</div>
		</motion.section>
	);
};

export default SkillSection;
