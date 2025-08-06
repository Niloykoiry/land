import Head from "next/head";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import ServicesSection from "../components/home/FutureSection";
import ProjectsSection from "../components/home/ProjectsSection";
import FutureSection from "../components/home/FutureSection";

export default function Home() {
  return (
    <>
      <Head>
        <title>Probashi Palli Group</title>
      </Head>
      <HeroSection />
      <AboutSection />
      <FutureSection />
    </>
  );
}
