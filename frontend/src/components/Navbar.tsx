import { useState } from "react";

type NavbarProps = {
  activeSection: string;
  showDinner: boolean;
};

const Navbar = ({
  activeSection,
  showDinner,
}: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { id: "home", label: "Home" },
    { id: "mass", label: "Mass" },
    ...(showDinner
      ? [{ id: "dinner", label: "Dinner" }]
      : []),
    { id: "rsvp", label: "RSVP" },
    { id: "faq", label: "FAQ" },
  ];

  const handleNavigation = (sectionId: string) => {
  setIsOpen(false);

  requestAnimationFrame(() => {
    const section = document.getElementById(sectionId);

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
};

  return (
    <nav className="sticky top-0 z-50 bg-primary text-secondary">
      <div className="mx-auto flex h-14 items-center justify-between px-6 md:h-16">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavigation("home")}
          className="font-heading text-xl"
        >
          C & J
        </button>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavigation(link.id)}
              className={`font-body text-sm transition-opacity ${
                activeSection === link.id
                  ? "font-bold"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span
            className={`h-0.5 w-6 bg-secondary transition-transform ${
              isOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />

          <span
            className={`h-0.5 w-6 bg-secondary transition-opacity ${
              isOpen ? "opacity-0" : ""
            }`}
          />

          <span
            className={`h-0.5 w-6 bg-secondary transition-transform ${
              isOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-secondary/20 bg-primary px-6 pb-5 pt-2 md:hidden">
          <div className="flex flex-col">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavigation(link.id)}
                className={`border-b border-secondary/20 py-3 text-left font-body text-sm ${
                  activeSection === link.id
                    ? "font-bold"
                    : ""
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;