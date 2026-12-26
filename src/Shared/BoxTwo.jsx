const BoxTwo = ({ icon, title, value, href }) => {
  const Wrapper = href ? "a" : "div";
  const wrapperProps = href
    ? {
        href,
        target: href.startsWith("http") ? "_blank" : undefined,
        rel: href.startsWith("http") ? "noopener noreferrer" : undefined,
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`group flex items-center gap-3.5 rounded-xl border border-transparent p-2.5 -ml-2.5 transition-all duration-300 ${
        href ? "hover:border-gray-200 hover:bg-white hover:shadow-sm" : ""
      }`}
    >
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--green)] text-white transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs sm:text-sm text-gray-500">{title}</p>
        <p className="text-sm sm:text-base font-semibold text-[var(--black)] break-words">
          {value}
        </p>
      </div>
    </Wrapper>
  );
};

export default BoxTwo;
