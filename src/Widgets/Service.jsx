import {
  ArrowUpRight,
  Atom,
  Layers,
  Layout,
  MonitorSmartphone,
  PlugZap,
  Server,
} from "lucide-react";
import SemiHeading from "../Shared/SemiHeading";
import ButtonOne from "../Shared/ButtonOne";
import BoxOne from "../Shared/BoxOne";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

const SERVICES = [
  {
    key: 1,
    icon: <Layout size={26} />,
    title: "Frontend Development",
    description:
      "Building responsive, interactive user interfaces with modern frameworks like React, Next.js, and Vue.",
    value: "Pixel-perfect implementations with smooth animations",
  },
  {
    key: 2,
    icon: <Server size={26} />,
    title: "Backend Development",
    description:
      "Designing robust APIs and server-side solutions using Node.js, Express, and microservices architecture.",
    value: "Scalable systems handling 10k+ concurrent users",
  },
  {
    key: 3,
    icon: <MonitorSmartphone size={26} />,
    title: "Responsive Web Design",
    description:
      "Make websites work smoothly across mobile, tablet, laptop, and desktop devices.",
    value: "Fast & Responsive",
  },
  {
    key: 4,
    icon: <PlugZap size={26} />,
    title: "API Integration",
    description:
      "Connect frontend applications with REST APIs and display dynamic data efficiently.",
    value: "Seamless Integration",
  },
  {
    key: 5,
    icon: <Atom size={26} />,
    title: "React Development",
    description:
      "Create scalable and interactive web applications using React and reusable components.",
    value: "Component-Based Architecture",
  },
  {
    key: 6,
    icon: <Layers size={26} />,
    title: "Next.js Development",
    description:
      "Develop high-performance websites and applications with Next.js, routing, SEO, and server-side features.",
    value: "High Performance",
  },
];

const Service = () => {
  return (
    <section
      id="services"
      className="border-y border-[#e5e7eb] bg-white px-6 lg:px-12 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <Reveal className="mb-12 flex flex-col items-center justify-between gap-5 md:flex-row">
          <SemiHeading h5="services" h2="what I offer" />

          <ButtonOne
            link="#contact"
            name="Hire Me"
            color="white"
            icon={<ArrowUpRight size={18} />}
          />
        </Reveal>

        {/* Services Grid */}
        <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((item) => (
            <StaggerItem key={item.key} className="h-full">
              <BoxOne
                icon={item.icon}
                title={item.title}
                description={item.description}
                value={item.value}
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default Service;
