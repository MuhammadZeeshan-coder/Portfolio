import {
  ArrowUpRight,
  BriefcaseBusiness,
  FolderOpen,
  MapPin,
  UserRound,
  Users,
} from "lucide-react";
import SemiHeading from "../Shared/SemiHeading";
import ButtonOne from "../Shared/ButtonOne";
import AboutCards from "../Shared/AboutCards";
import {
  AnimatedCounter,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "../components/MotionPrimitives";

const INFO = [
  {
    icon: <BriefcaseBusiness size={26} />,
    h5: "Experience",
    h3: <AnimatedCounter value={6} suffix="+ Months" />,
    p: "of working experience",
  },
  {
    icon: <FolderOpen size={26} />,
    h5: "Projects",
    h3: <AnimatedCounter value={15} suffix="+" />,
    p: "completed projects",
  },
  {
    icon: <Users size={26} />,
    h5: "Clients",
    h3: <AnimatedCounter value={10} suffix="+" />,
    p: "happy clients worldwide",
  },
  {
    icon: <MapPin size={26} />,
    h5: "Location",
    h3: "Pakistan",
    p: "available for work",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="w-full bg-[var(--white)] py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 text-[var(--black)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left Side */}
        <Reveal className="flex flex-col items-center sm:flex-row sm:items-start gap-7">
          <div
            className="flex shrink-0 items-center justify-center w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-white shadow-lg border border-gray-100"
            aria-hidden="true"
          >
            <UserRound
              className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-[var(--black)]"
              strokeWidth={1.2}
            />
          </div>

          <div className="text-center sm:text-left">
            <div className="flex justify-center sm:justify-start">
              <SemiHeading h5="About Me" h2="Who I Am" />
            </div>

            <p className="mt-5 max-w-xl text-sm sm:text-base leading-7 font-medium text-[var(--black)]/80">
              I&apos;m a passionate Full Stack Developer who loves building
              beautiful, functional, and user-centered web applications. I enjoy
              turning complex problems into simple, elegant solutions while
              creating fast and responsive digital experiences.
            </p>

            <div className="mt-8 flex justify-center sm:justify-start">
              <ButtonOne
                link="#contact"
                name="Let's Talk"
                icon={<ArrowUpRight size={18} />}
                color="black"
              />
            </div>
          </div>
        </Reveal>

        {/* Right Side Cards */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {INFO.map((item) => (
            <StaggerItem key={item.h5}>
              <AboutCards
                icon={item.icon}
                h5={item.h5}
                h3={item.h3}
                p={item.p}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default About;
