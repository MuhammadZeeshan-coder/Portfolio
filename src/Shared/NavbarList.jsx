const NavbarList = ({ link, name, isActive = false, onClick }) => {
  return (
    <li>
      <a
        href={link}
        onClick={onClick}
        aria-current={isActive ? "page" : undefined}
        className={`relative py-1 font-semibold text-sm xl:text-[15px] text-[var(--black)] transition-opacity duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-[var(--black)] after:transition-all after:duration-300 ${
          isActive ? "after:w-full" : "after:w-0 hover:after:w-full opacity-85 hover:opacity-100"
        }`}
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {name}
      </a>
    </li>
  );
};

export default NavbarList;
