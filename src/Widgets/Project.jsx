import { ArrowUpRight } from "lucide-react";
import ProjectCard from "../Shared/ProjectCard";
import SemiHeading from "../Shared/SemiHeading";
import ButtonOne from "../Shared/ButtonOne";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
import p4 from "../assets/p4.png";
import p5 from "../assets/p5.png";
import p6 from "../assets/p6.png";

const PROJECTS = [
  {
    id: "headphone-website",
    link: "https://headphone-sooty.vercel.app/",
    image: p5,
    title: "Headphone Website",
    description:
      "Modern fashion e-commerce platform focused on style, simplicity, and user experience.",
  },
  {
    id: "maintain-iq",
    link: "https://maintain-iq-dun.vercel.app/",
    image: p6,
    title: "Maintain IQ",
    description:
      "An asset management website that helps you track and manage your assets efficiently.",
  },
  {
    id: "technokids",
    link: "https://techno-kids.netlify.app/",
    image: p1,
    title: "TechnoKids",
    description: "I made this website for an AI and Humanoid Robots course.",
  },
  {
    id: "mz-travels",
    link: "https://techno-kids.netlify.app/",
    image: p2,
    title: "MZ Travels",
    description:
      "Explore breathtaking destinations and uncover hidden gems around the world. Plan your perfect journey with curated experiences.",
  },
  {
    id: "smit",
    link: "https://techno-kids.netlify.app/",
    image: p3,
    title: "SMIT",
    description: "Clone website of Saylani Mass IT Training.",
  },
  {
    id: "helphub-ai",
    link: "https://hackathosmit.netlify.app",
    image: p4,
    title: "HelpHub AI",
    description:
      "HelpHub AI connects people through a smart, community-driven support system powered by AI.",
  },
];

const Project = () => {
  return (
    <section id="project" className="bg-[var(--white)] py-16 sm:py-20 px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <Reveal className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <SemiHeading h2="featured projects" h5="projects" />

          <ButtonOne
            link="#contact"
            name="Start a Project"
            icon={<ArrowUpRight size={18} />}
            color="white"
          />
        </Reveal>

        {/* Projects Grid */}
        <StaggerGrid className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((item) => (
            <StaggerItem key={item.id}>
              <ProjectCard
                image={item.image}
                title={item.title}
                description={item.description}
                link={item.link}
                githubLink={item.githubLink}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default Project;
