import { ArrowRight, ExternalLink, Github } from "lucide-react";
import React from "react";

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

const ProjectsSection = () => {
        return (
                <section id="projects" className="py-24 px-4">
                        <div className="container max-w-6xl mx-auto">
                                <div className="text-center mb-16">
                                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                                Featured <span className="text-primary">Projects</span>
                                        </h2>
                                        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                                                Here are some of the projects I've worked on. Each project showcases my
                                                skills in turning ideas into functional applications.
                                        </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {projects.map((project) => (
                                                <div
                                                        key={project.id}
                                                        className="group bg-card rounded-2xl overflow-hidden shadow-lg border border-border/10 flex flex-col h-full transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2"
                                                >
                                                        <div className="relative h-56 overflow-hidden">
                                                                <img
                                                                        src={project.image}
                                                                        alt={project.title}
                                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                                />
                                                        </div>

                                                        <div className="p-6 flex flex-col flex-grow">
                                                                <h3 className="text-2xl font-bold text-primary mb-2">
                                                                        {project.title}
                                                                </h3>
                                                                <p className="text-foreground/80 mb-4 text-base leading-relaxed">
                                                                        {project.description}
                                                                </p>

                                                                <div className="mt-auto pt-4">
                                                                        <div className="flex flex-wrap gap-2 mb-6">
                                                                                {/* === PHẦN THAY ĐỔI CHÍNH LÀ Ở ĐÂY === */}
                                                                                {project.tags
                                                                                        .slice(0, 5)
                                                                                        .map((tag, idx) => (
                                                                                                <a
                                                                                                        key={idx}
                                                                                                        href={`https://github.com/search?q=${tag}`}
                                                                                                        target="_blank"
                                                                                                        rel="noopener noreferrer"
                                                                                                        className="text-xs font-semibold bg-primary/10 text-primary rounded-full px-3 py-1 hover:bg-primary/20 transition-colors cursor-pointer"
                                                                                                >
                                                                                                        {tag}
                                                                                                </a>
                                                                                        ))}
                                                                        </div>

                                                                        <div className="flex items-center gap-4 text-sm font-medium">
                                                                                {project.demoUrl && (
                                                                                        <a
                                                                                                href={project.demoUrl}
                                                                                                target="_blank"
                                                                                                rel="noopener noreferrer"
                                                                                                className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                                                                                        >
                                                                                                <ExternalLink
                                                                                                        size={18}
                                                                                                />
                                                                                                Live Demo
                                                                                        </a>
                                                                                )}
                                                                                <a
                                                                                        href={project.githubUrl}
                                                                                        target="_blank"
                                                                                        rel="noopener noreferrer"
                                                                                        className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                                                                                >
                                                                                        <Github size={18} />
                                                                                        Source Code
                                                                                </a>
                                                                        </div>
                                                                </div>
                                                        </div>
                                                </div>
                                        ))}
                                </div>

                                <div className="text-center mt-16">
                                        <a
                                                href="https://github.com/FatPat117"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="cosmic-button inline-flex items-center justify-center gap-2"
                                        >
                                                See More on Github <ArrowRight size={16} />
                                        </a>
                                </div>
                        </div>
                </section>
        );
};

export default ProjectsSection;
