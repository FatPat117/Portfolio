import { Facebook, Linkedin, Mail, Phone } from "lucide-react";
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

const itemVariant = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.4, ease: "easeOut" },
	},
};

const ContactSection = () => {
	return (
		<motion.section
			id="contact"
			className="py-24 px-4 relative bg-secondary/30"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.2 }}
			variants={sectionVariants}
		>
			<div className="container max-w-5xl mx-auto">
				<motion.h2
					className="text-center text-3xl  md:text-4xl font-bold mb-4"
					variants={sectionVariants}
				>
					Get In <span className="text-primary"> Touch</span>
				</motion.h2>
				<motion.p
					className="text-center text-foreground mb-12 max-w-xl mx-auto"
					variants={sectionVariants}
				>
					Have a project in mind or want to collaborate? Feel free to reach out!
				</motion.p>
				<div className="grid grid-cols-1 items-center justify-center  gap-12">
					<motion.div
						className="w-full space-y-8 grid grid-cols-1 md:grid-cols-2 justify-between"
						variants={staggerContainer}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, amount: 0.2 }}
					>
						<motion.div variants={itemVariant}>
							<h3 className="text-left text-2xl font-semibold mb-6">
								Contact Information
							</h3>
							<div className="space-y-6 grid grid-cols-1 justify-center text-center">
								<div className="flex items-start space-x-4">
									<div className="p-3 rounded-full bg-primary/10">
										<Mail className="h-6 w-6 text-primary" />
									</div>
									<div className="text-start">
										<h4 className="font-medium">Email</h4>
										<a
											href="mailto:ntphat110705@gmail.com"
											className="text-foreground hover:text-primary transition-colors"
										>
											ntphat110705@gmail.com
										</a>
									</div>
								</div>
								<div className="flex items-start space-x-4 ">
									<div className="p-3 rounded-full bg-primary/10">
										<Phone className="h-6 w-6 text-primary" />
									</div>
									<div className="text-start">
										<h4 className="font-medium">Phone</h4>
										<a
											href="tel:+84915846339"
											className="text-foreground hover:text-primary transition-colors"
										>
											0915846339
										</a>
									</div>
								</div>
							</div>
						</motion.div>
						<motion.div variants={itemVariant}>
							<div className="pt-8 md:pt-0">
								<h3 className="text-2xl font-semibold mb-6">
									Connect with me
								</h3>
								<div className="flex space-x-4 justify-center ">
									<a
										href="https://www.facebook.com/ngtanphat1107"
										target="_blank"
									>
										<Facebook className="h-6 w-6 text-primary hover:bg-white rounded-full hover:h-8 hover:w-8 hover:text-blue-500 transition-all duration-300" />
									</a>
									<a
										href="https://www.linkedin.com/in/nguy%E1%BB%85n-t%E1%BA%A5n-ph%C3%A1t-8718622b6/"
										target="_blank"
									>
										<Linkedin
											className="h-6 w-6 text-primary 
										hover:rounded-full hover:bg-white 
									  hover:w-8 hover:h-8 hover:text-blue-500 transition-all duration-300"
										/>
									</a>
								</div>
							</div>
						</motion.div>
					</motion.div>
				</div>
			</div>
		</motion.section>
	);
};

export default ContactSection;
