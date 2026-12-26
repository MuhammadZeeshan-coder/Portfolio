const SkillCard = ({ image, title }) => {
  return (
    <div className="flex w-fit items-center gap-2.5 rounded-2xl border border-gray-300 bg-white px-4 py-2 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--green)] hover:shadow-md">
      <div className="flex items-center justify-center text-2xl" aria-hidden="true">
        {image}
      </div>
      <h3
        className="text-sm font-bold text-[var(--black)] whitespace-nowrap"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {title}
      </h3>
    </div>
  );
};

export default SkillCard;
