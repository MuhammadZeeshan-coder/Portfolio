const AboutCards = ({ icon, h5, h3, p }) => {
  return (
    <div className="group w-full min-h-[120px] flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--green)] hover:shadow-lg">
      {/* Icon */}
      <div
        className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-[var(--green)] transition-all duration-300 group-hover:bg-[var(--green)] group-hover:text-[var(--black)] group-hover:border-[var(--green)]"
        aria-hidden="true"
      >
        {icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0" style={{ fontFamily: "Poppins, sans-serif" }}>
        <h3 className="text-sm sm:text-base font-semibold capitalize text-[var(--black)]">
          {h5}
        </h3>
        <p className="mt-1 text-lg sm:text-xl font-bold text-[var(--green)]">
          {h3}
        </p>
        <p className="mt-0.5 text-xs sm:text-sm text-gray-600 leading-5">
          {p}
        </p>
      </div>
    </div>
  );
};

export default AboutCards;
