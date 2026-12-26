import { CheckCircle } from "lucide-react";

const BoxOne = ({ icon, title, description, value }) => {
  return (
    <article className="group flex h-full flex-col rounded-xl border-2 border-gray-200 bg-white p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--green)] hover:shadow-lg">
      <div
        className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[var(--green)] text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        {icon}
      </div>

      <h3
        className="mt-4 text-lg sm:text-xl font-bold text-[var(--black)]"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm sm:text-[15px] leading-relaxed text-gray-700">
        {description}
      </p>

      <div className="mt-5 flex items-center gap-2 border-t border-gray-200 pt-4">
        <CheckCircle
          size={19}
          className="shrink-0 text-[var(--green)]"
          strokeWidth={2.5}
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-[var(--black)]">{value}</p>
      </div>
    </article>
  );
};

export default BoxOne;
