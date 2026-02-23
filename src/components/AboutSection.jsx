import { Briefcase, Code, User } from "lucide-react";
import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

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
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.4, ease: "easeOut" },
	},
};

const AboutSection = () => {
	return (
		<motion.section
			id="about"
			className="py-24 px-4 relative"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.2 }}
			variants={sectionVariants}
		>
			<div className="container mx-auto max-w-5xl">
				<motion.h2
					className="text-3xl md:text-4xl font-bold text-center mb-10"
					variants={sectionVariants}
				>
					About <span className="text-primary">Me</span>
				</motion.h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
					<motion.div
						className="space-y-6"
						variants={sectionVariants}
					>
						<h3 className="text-2xl font-semibold">Passionate Web Developer</h3>

						<p className="text-foreground ">
							I am a web developer passionate about building clean,
							responsive, and user-friendly websites. I enjoy learning new
							technologies and turning ideas into functional, visually
							appealing web applications.
						</p>

						<div className="flex flex-col sm:flex-row gap-4 pt-4  justify-center">
							<a href="#contact" className="cosmic-button">
								Get In Touch
							</a>

							<a
								href="#contact"
								className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/60 hover:text-foreground transition-colors duration-300"
							>
								Download CV
							</a>
						</div>
					</motion.div>

					<motion.div
						className="grid grid-cols-1 gap-6"
						variants={staggerContainer}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
					>
						<motion.div className="gradient-border p-6 card-hover" variants={cardVariant}>
							<div className="flex items-start gap-4">
								<div className="p-3 rounded-full bg-primary/10">
									<Code className="h-6 w-6 text-primary" />
								</div>
								<div className="text-left">
									<h4 className="font-semibold text-lg">
										Web Development
									</h4>
									<p className="text-foreground">
										Creating responsive websites and web
										applications with modern framework
									</p>
								</div>
							</div>
						</motion.div>
						<motion.div className="gradient-border p-6 card-hover" variants={cardVariant}>
							<div className="flex items-start gap-4">
								<div className="p-3 rounded-full bg-primary/10">
									<User className="h-6 w-6 text-primary" />
								</div>
								<div className="text-left">
									<h4 className="font-semibold text-lg">
										UI/UX Design
									</h4>
									<p className="text-foreground">
										Designing intuitive user interfaces and
										user experiences
									</p>
								</div>
							</div>
						</motion.div>
						<motion.div className="gradient-border p-6 card-hover" variants={cardVariant}>
							<div className="flex items-start gap-4">
								<div className="p-3 rounded-full bg-primary/10">
									<Briefcase className="h-6 w-6 text-primary" />
								</div>
								<div className="text-left">
									<h4 className="font-semibold text-lg">
										Project Management
									</h4>
									<p className="text-foreground">
										Managing projects from start to finish
										with a focus on efficiency and
										effectiveness
									</p>
								</div>
							</div>
						</motion.div>
					</motion.div>
				</div>
			</div>
		</motion.section>
	);
};

export default AboutSection;
