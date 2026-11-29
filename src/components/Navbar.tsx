import { useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [sidebar, setSidebar] = useState<boolean>(false)

  function handleSidebar() {
    setSidebar(!sidebar)
  }

  return (
    <nav aria-label="Main navigation" className="h-16 flex justify-between items-center max-w-screen-md mx-auto px-4 md:px-0">
      <a href="#home" className="text-2xl font-bold transition-colors hover:text-green-400" onClick={() => setSidebar(false)}>Hanep</a>
      <div
        id="mobile-menu"
        className={`fixed md:static z-30 mt-16 md:mt-0 top-0 left-0 bottom-0 right-0 bg-zinc-900 md:bg-transparent ${sidebar ? 'visible translate-x-0' : 'invisible translate-x-full md:visible'} transition-transform md:translate-x-0 flex`}
      >
        <ul className="flex flex-col md:flex-row items-center gap-5 text-lg font-medium px-4 md:px-0 w-full">
          {links.map(link => (
            <li key={link.href} className="w-full md:w-auto text-center md:text-start">
              <a
                href={link.href}
                className="block md:inline w-full border-b md:border-none border-zinc-700 p-4 md:p-0 transition-colors hover:text-green-400"
                onClick={() => setSidebar(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        className="flex flex-col gap-[6px] md:hidden"
        onClick={handleSidebar}
        aria-label={sidebar ? "Close menu" : "Open menu"}
        aria-expanded={sidebar}
        aria-controls="mobile-menu"
      >
        <span aria-hidden="true" className={`w-8 h-[3px] bg-zinc-100 rounded transition-transform ${sidebar ? 'translate-y-[9px] rotate-45' : ''}`}></span>
        <span aria-hidden="true" className={`w-8 h-[3px] bg-zinc-100 rounded transition-opacity ${sidebar ? 'opacity-0' : ''}`}></span>
        <span aria-hidden="true" className={`w-8 h-[3px] bg-zinc-100 rounded transition-transform ${sidebar ? '-translate-y-[9px] -rotate-45' : ''}`}></span>
      </button>
    </nav>
  )
}
