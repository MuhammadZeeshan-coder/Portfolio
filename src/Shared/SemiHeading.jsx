import { Minus } from "lucide-react";

const SemiHeading = ({ h5, h2, align = "left" }) => {
  const alignClasses =
    align === "center"
      ? "items-center text-center mx-auto"
      : "items-start text-left";

  return (
    <div className={`flex flex-col w-fit ${alignClasses}`}>
      <h5 className="uppercase text-xs sm:text-sm font-bold flex items-center gap-0.5 tracking-wider text-[var(--green)]">
        <Minus size={18} strokeWidth={2.5} aria-hidden="true" />
        {h5}
      </h5>
      <h2
        className="capitalize font-semibold text-2xl sm:text-4xl leading-tight text-[var(--black)] mt-0.5"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {h2}
      </h2>
    </div>
  );
};

export default SemiHeading;
