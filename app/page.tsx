import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSlider from "@/components/ProjectsSlider";
import About from "@/components/About";
import ExperienceEducation from "@/components/ExperienceEducation";
import ToolsGrid from "@/components/ToolsGrid";
import GithubActivity from "@/components/GithubActivity";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-theme-bg text-theme-text">
      {/* 1. Header */}
      <Navbar />

      <main className="flex-grow">
        {/* 2. Hero */}
        <Hero />

        {/* 3. Selected work */}
        <ProjectsSlider />

        {/* 4. About me */}
        <About />

        {/* 5. Experience & education */}
        <ExperienceEducation />

        {/* 6. Technical skills */}
        <ToolsGrid />

        {/* 7. GitHub activity */}
        <GithubActivity />

        {/* 8. Contact */}
        <Contact />
      </main>

      {/* 9. Footer */}
      <Footer />
      <BackToTop />
    </div>
  );
}
