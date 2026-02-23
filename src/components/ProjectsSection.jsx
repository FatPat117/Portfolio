import { ArrowRight, ExternalLink, Github } from "lucide-react";
import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const projects = [
	{
		id: 1,
		title: "Comfy Store",
		description: "A modern e-commerce store built with React, Tailwind CSS, DaisyUI (Front-end Only).",
		image: "/Comfy.png",
		tags: ["React", "TailwindCSS", "DaisyUI"],
		githubUrl: "https://github.com/FatPat117/Comfy_Store",
		demoUrl: "https://react-vite-comfy-store-v2.netlify.app/",
	},
	{
		id: 2,
		title: "Chat app",
		description:
			"A real-time chat application built with React,TailwindCSS, DaisyUI, Lucide, Node.js, JWT and Socket.io.",
		image: "/ChatApp.png",
		tags: ["React", "TailwindCSS", "Node.js", "Socket.io", "JWT"],
		githubUrl: "https://github.com/FatPat117/Chat_App",
		demoUrl: "https://chat-app-hih7.onrender.com/login",
	},
	{
		id: 3,
		title: "Youtube Clone API",
		description:
			"A feature-rich YouTube clone RESTful API with Express.js, MongoDB, Mongoose, JWT authentication, and Cloudinary for media.",
		image: "/youtubeapi.png",
		tags: ["Express.js", "MongoDB", "Mongoose", "JWT", "Cloudinary"],
		githubUrl: "https://github.com/FatPat117/Youtube_Clone_API",
	},
	{
		id: 4,
		title: "Easy Shop (E-commerce Platform)",
		description:
			"A fullstack e-commerce platform with ReactJS, Tailwind CSS, Node.js, and Express.js, featuring role-based access (Admin, Seller, User).",
		image: "/e-commerce.png",
		tags: ["ReactJS", "Redux", "NodeJS", "ExpressJS", "MongoDB", "Socket.IO"],
		githubUrl: "https://github.com/FatPat117/E-Commerce-Web",
		demoUrl: "https://e-commerce-web-eta-black.vercel.app/",
	},
];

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
		transition: { staggerChildren: 0.15 },
	},
};

const cardVariant = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.5, ease: "easeOut" },
	},
};

const ProjectsSection = () => {
	return (
		<motion.section
			id="projects"
			className="py-24 px-4 bg-slate-100 dark:bg-transparent"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.1 }}
			variants={sectionVariants}
		>
			<div className="container max-w-6xl mx-auto">
				<motion.div className="text-center mb-16" variants={sectionVariants}>
					<h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
						Featured{" "}
						<span className="text-purple-600 dark:text-purple-400">
							Projects
						</span>
					</h2>
					<p className="text-lg text-slate-500 dark:text-white/50 max-w-2xl mx-auto">
						Here are some of the projects I've worked on. Each project showcases
						my skills in turning ideas into functional applications.
					</p>
				</motion.div>

				<motion.div
					className="grid grid-cols-1 md:grid-cols-2 gap-8"
					variants={staggerContainer}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.1 }}
				>
					{projects.map((project) => (
						<motion.div
							key={project.id}
							variants={cardVariant}
							className="group bg-white shadow-md dark:shadow-none dark:bg-white/5 dark:backdrop-blur-md rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 flex flex-col h-full transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-500/30 hover:shadow-xl dark:hover:shadow-purple-500/10 hover:-translate-y-2"
						>
							<div className="relative h-56 overflow-hidden">
								<img
									src={project.image}
									alt={project.title}
									className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/60 dark:from-black/80 via-black/10 dark:via-black/20 to-transparent" />
							</div>

							<div className="p-6 flex flex-col flex-grow">
								<h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
									{project.title}
								</h3>
								<p className="text-slate-600 dark:text-white/70 mb-5 text-sm leading-relaxed">
									{project.description}
								</p>

								<div className="mt-auto pt-4 border-t border-slate-100 dark:border-white/5">
									<div className="flex flex-wrap gap-2 mb-6">
										{project.tags.slice(0, 5).map((tag, idx) => (
											<span
												key={idx}
												className="bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20 px-2.5 py-0.5 rounded-full text-xs font-medium"
											>
												{tag}
											</span>
										))}
									</div>

									<div className="flex items-center gap-3">
										{project.demoUrl && (
											<a
												href={project.demoUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-purple-600 dark:bg-purple-500 text-white transition-all duration-300 hover:bg-purple-700 dark:hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-500/25"
											>
												<ExternalLink size={15} />
												Live Demo
											</a>
										)}
										<a
											href={project.githubUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-300 transition-all duration-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-white/30"
										>
											<Github size={15} />
											Source Code
										</a>
									</div>
								</div>
							</div>
						</motion.div>
					))}
				</motion.div>

				<motion.div
					className="text-center mt-16"
					variants={sectionVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.5 }}
				>
					<a
						href="https://github.com/FatPat117"
						target="_blank"
						rel="noopener noreferrer"
						className="cosmic-button inline-flex items-center justify-center gap-2"
					>
						See More on Github <ArrowRight size={16} />
					</a>
				</motion.div>
			</div>
		</motion.section>
	);
};

export default ProjectsSection;
