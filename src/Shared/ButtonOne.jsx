const VARIANT_MAP = {
  black: "btn-black",
  white: "btn-white",
  secondary: "btn-secondary",
  "card-one": "btn-card-one",
  "card-two": "btn-card-two",
  green: "btn-green",
};

const ButtonOne = ({
  name,
  icon,
  link,
  color = "black",
  target,
  download,
  onClick,
  type = "button",
  className = "",
  ariaLabel,
}) => {
  const variantClass = VARIANT_MAP[color] || "btn-black";
  const baseClasses =
    "inline-flex items-center justify-center gap-1.5 rounded-[55px] px-6 py-3 text-xs md:text-sm font-semibold uppercase tracking-wide transition-all duration-300 cursor-pointer whitespace-nowrap select-none active:scale-[0.98]";

  const content = (
    <>
      <span>{name}</span>
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
    </>
  );

  if (link) {
    const isExternal = target === "_blank";
    return (
      <a
        href={link}
        target={download ? undefined : target}
        download={download || undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={onClick}
        aria-label={ariaLabel || name}
        className={`${baseClasses} ${variantClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel || name}
      className={`${baseClasses} ${variantClass} ${className}`}
    >
      {content}
    </button>
  );
};

export default ButtonOne;
