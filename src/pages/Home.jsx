import { useOutletContext } from "react-router-dom";
import usePageTitle from "./usePageTitle";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import HeroSection from "../components/HeroSection";
import ProjectsSection from "../components/ProjectsSection";
import SkillSection from "../components/SkillSection";
import "./home.css";

export default function Home() {
	usePageTitle();
	const { homeCategory: category, setHomeCategory: setCategory } = useOutletContext();

	return (
		<>
			<HeroSection onBrowse={setCategory} />
			<ProjectsSection category={category} onFilter={setCategory} />
			<AboutSection />
			<SkillSection />
			<ContactSection />
		</>
	);
}
