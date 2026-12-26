import { Code2, ExternalLink } from "lucide-react";
import ButtonOne from "./ButtonOne";

const ProjectCard = ({ image, title, description, link, githubLink }) => {
  const hasGithub = Boolean(githubLink && githubLink !== "#");

  return (
    <article className="group w-full rounded-3xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--green)]/80 hover:shadow-xl">
      <div className="relative h-80 sm:h-88 overflow-hidden rounded-[18px] border border-gray-200 bg-gray-100">
        {/* Image */}
        <img
          src={image}
          alt={`${title} project preview`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Dark Overlay on Hover / Mobile */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/68 max-md:bg-black/65"
        />

        {/* Hover / Mobile Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-md:opacity-100">
          <h3
            className="text-xl sm:text-2xl font-semibold text-white"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            {title}
          </h3>

          <div className="my-2.5 h-0.5 w-14 bg-[var(--green)]" />

          <p className="text-sm leading-6 text-white/85 line-clamp-3">
            {description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <ButtonOne
              name="Live Demo"
              link={link}
              color="card-one"
              target="_blank"
              icon={<ExternalLink size={14} />}
              className="px-4 py-2 text-xs"
            />

            {hasGithub && (
              <ButtonOne
                name="GitHub"
                link={githubLink}
                color="card-two"
                target="_blank"
                icon={<Code2 size={14} />}
                className="px-4 py-2 text-xs"
              />
            )}
          </div>
        </div>

        {/* Default Bottom Label (Desktop) */}
        <div className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-sm p-4 sm:p-5 transition-transform duration-500 group-hover:translate-y-full max-md:translate-y-full">
          <h3
            className="text-lg font-semibold text-[var(--black)]"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            {title}
          </h3>
          <div className="mt-1.5 h-[2px] w-14 bg-[var(--black)]" />
          <p className="mt-2 text-sm leading-6 text-gray-600 line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
