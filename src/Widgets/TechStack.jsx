import Skill from "../Shared/Skill";
import { Reveal } from "../components/MotionPrimitives";

const SKILLS_DATA = [
  {
    title: "React",
    image: <i className="fa-brands fa-react" style={{ color: "rgb(116, 192, 252)" }} />,
  },
  {
    title: "JavaScript",
    image: <i className="fa-brands fa-square-js" style={{ color: "rgb(255, 212, 59)" }} />,
  },
  {
    title: "HTML 5",
    image: <i className="fa-brands fa-html5" style={{ color: "#ffae00" }} />,
  },
  {
    title: "CSS",
    image: <i className="fa-brands fa-css3-alt" style={{ color: "#0384ff" }} />,
  },
  {
    title: "Node.js",
    image: <i className="fa-brands fa-node-js" style={{ color: "#287d38" }} />,
  },
  {
    title: "Bootstrap 5",
    image: <i className="fa-brands fa-bootstrap" style={{ color: "#6f47e6" }} />,
  },
];

const TechStack = () => {
  return (
    <section
      id="tech-stack"
      className="border-y border-[#e5e7eb] bg-white py-16 sm:py-20"
    >
      <Reveal className="text-center px-5">
        <h5 className="uppercase text-xs sm:text-sm font-bold tracking-wider mb-1 text-[var(--green)]">
          tech stack
        </h5>
        <h2
          className="capitalize font-semibold text-2xl sm:text-4xl leading-tight text-[var(--black)]"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          technologies I work with
        </h2>
      </Reveal>

      <Skill skills={SKILLS_DATA} />
    </section>
  );
};

export default TechStack;
