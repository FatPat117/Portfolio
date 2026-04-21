import { ArrowRight, ExternalLink, Github } from "lucide-react";
import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const projects = [
	{
		id: 1,
		title: "Comfy Store",
		category: "Frontend",
		description:
			"A modern e-commerce experience with product browsing, category filtering, cart flow, and a polished responsive UI. The project focuses on clean component architecture, reusable styling patterns, and smooth user interactions for shopping journeys.",
		image: "/Comfy.png",
		tags: ["React", "TailwindCSS", "DaisyUI"],
		githubUrl: "https://github.com/FatPat117/Comfy_Store",
		demoUrl: "https://react-vite-comfy-store-v2.netlify.app/",
	},
	{
		id: 2,
		title: "Chat app",
		category: "Fullstack",
		description:
			"A real-time messaging platform with secure JWT authentication, live conversations using Socket.io, and a responsive interface for one-to-one communication. It includes modern UI components, session handling, and a scalable structure for extending social features.",
		image: "/ChatApp.png",
		tags: ["React", "TailwindCSS", "Node.js", "Socket.io", "JWT"],
		githubUrl: "https://github.com/FatPat117/Chat_App",
		demoUrl: "https://chat-app-hih7.onrender.com/login",
	},
	{
		id: 3,
		title: "Youtube Clone",
		category: "Backend",
		description:
			"A YouTube-inspired platform architecture featuring media-focused data models, authentication, and content management flows for videos, channels, and user interactions. The project emphasizes robust REST design, Cloudinary-based media handling, and maintainable service structure.",
		image: "/youtubeapi.png",
		tags: ["Express.js", "MongoDB", "Mongoose", "JWT", "Cloudinary"],
		githubUrl: "https://github.com/FatPat117/Youtube_Clone_API",
	},
	{
		id: 4,
		title: "Easy Shop (E-commerce Platform)",
		category: "Fullstack",
		description:
			"An e-commerce platform with role-based workflows for users, sellers, and admins, including product management, order handling, and account-level permissions. It is designed to mirror real marketplace operations while keeping performance and UI usability in balance.",
		image: "/e-commerce.png",
		tags: ["ReactJS", "Redux", "NodeJS", "ExpressJS", "MongoDB", "Socket.IO"],
		githubUrl: "https://github.com/FatPat117/E-Commerce-Web",
		demoUrl: "https://e-commerce-web-eta-black.vercel.app/",
	},
	{
		id: 5,
		title: "Spotify Clone Services",
		category: "Backend",
		description:
			"A Spotify-style service layer supporting authentication, media uploads, and complete music domain management across songs, artists, albums, and playlists. The design focuses on clear resource relationships, secure access control, and production-oriented media workflows.",
		image: "/spotify-api.jpg",
		tags: ["Express.js", "MongoDB", "Mongoose", "JWT", "Cloudinary"],
		githubUrl: "https://github.com/FatPat117/Spotify-Clone-API",
	},
	{
		id: 6,
		title: "Spotify Clone",
		category: "Fullstack",
		description:
			"A Spotify-inspired music platform with real-time social activity, interactive playback experiences, admin operations, and streamlined media workflows. It combines modern authentication, dynamic UI updates, and scalable data handling to deliver a rich streaming product feel.",
		image: "/spotifyclone.jpg",
		tags: ["React", "TypeScript", "Node.js", "MongoDB", "Socket.io"],
		githubUrl: "https://github.com/FatPat117/Spotify",
		demoUrl: "https://spotify-date.onrender.com/",
	},
	{
		id: 7,
		title: "RestaurantWeb",
		category: "Frontend",
		description:
			"A multi-role restaurant ordering system with customer, merchant, and admin experiences, real-time notifications, chat, and payment integration. The project highlights complex dashboard flows, modular UI architecture, and strong state management in a production-like app setup.",
		image: "/restaurant.jpg",
		tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
		githubUrl: "https://github.com/duynhan935/SE347",
	},
	{
		id: 8,
		title: "Microservice Chat App",
		category: "Backend",
		description:
			"A chat platform built on microservice architecture with dedicated services, shared packages, and gateway-based communication. It demonstrates service separation, containerized deployment, and TypeScript workspace organization for scalable distributed development.",
		image: "/microservice-chat-app.jpg",
		tags: ["Node.js", "TypeScript", "Microservices", "Docker", "API Gateway"],
		githubUrl: "https://github.com/FatPat117/Microservice-chat-app-be",
	},
	{
		id: 9,
		title: "CodeSync (Online Interview Platform)",
		category: "Fullstack",
		description:
			"A professional interview platform featuring video meetings, live coding collaboration, scheduling, and candidate tracking across interview stages. It combines real-time communication, robust role-based flows, and dashboard-driven management for end-to-end technical interview operations.",
		image: "/codesync.jpg",
		tags: ["Next.js", "TypeScript", "Convex", "Clerk", "Stream.io"],
		githubUrl: "https://github.com/FatPat117/CodeSync",
		demoUrl: "https://online-interview-platform-two.vercel.app/",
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
	const [activeFilter, setActiveFilter] = useState("All");
	const filterOptions = ["All", "Frontend", "Backend", "Fullstack"];
	const filteredProjects =
		activeFilter === "All"
			? projects
			: projects.filter((project) => project.category === activeFilter);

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

					<div className="mt-8 flex flex-wrap justify-center gap-3">
						{filterOptions.map((option) => {
							const isActive = activeFilter === option;
							return (
								<button
									key={option}
									type="button"
									onClick={() => setActiveFilter(option)}
									className={`px-4 py-2 text-sm font-medium rounded-full border transition-all duration-300 ${
										isActive
											? "bg-purple-600 text-white border-purple-600 dark:bg-purple-500 dark:border-purple-500"
											: "bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-white/10"
									}`}
								>
									{option}
								</button>
							);
						})}
					</div>
				</motion.div>

				<motion.div
					className="grid grid-cols-1 gap-8"
					variants={staggerContainer}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.1 }}
				>
					{filteredProjects.map((project) => (
						<motion.div
							key={project.id}
							variants={cardVariant}
							initial="hidden"
							animate="visible"
							className="group bg-white shadow-md dark:shadow-none dark:bg-white/5 dark:backdrop-blur-md rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 flex flex-row h-full transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-500/30 hover:shadow-xl dark:hover:shadow-purple-500/10 hover:-translate-y-2"
						>
							<div className="relative w-[40%] min-h-[240px] overflow-hidden bg-slate-100 dark:bg-slate-900/50 p-2">
								<img
									src={project.image}
									alt={project.title}
									className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 rounded-lg"
								/>
								<div className="absolute inset-0 bg-gradient-to-r from-black/20 dark:from-black/30 via-transparent to-transparent" />
							</div>

							<div className="p-6 flex flex-col flex-grow w-[60%]">
								<span className="inline-flex w-fit mb-3 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
									{project.category}
								</span>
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
