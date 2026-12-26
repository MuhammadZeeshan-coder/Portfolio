import SkillCard from "./SkillCard";

const Skill = ({ skills }) => {
  const loopSkills = [...skills, ...skills, ...skills];

  return (
    <div className="slider-wrapper relative w-full overflow-hidden bg-transparent py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent"
      />

      <div className="slider-track gap-6 pr-6">
        {loopSkills.map((skill, index) => (
          <SkillCard key={`${skill.title}-${index}`} {...skill} />
        ))}
      </div>
    </div>
  );
};

export default Skill;
