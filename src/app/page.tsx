import HomeJourney from "@/components/HomeJourney";
import Projects from "@/sections/Projects";
import { getFeaturedProjects } from "@/lib/projects";
import "./globals.css";

export default function Home() {
  return <HomeJourney projectsSection={<Projects projects={getFeaturedProjects()} />} />;
}
