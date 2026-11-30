import { IoLink, IoLogoGithub } from "react-icons/io5";
import SectionHeading from "../components/SectionHeading";

type Project = {
  name: string;
  image: string;
  description: string;
  links?: {
    github?: string;
    website?: string;
  };
  techStack: string[];
};

const projects: Project[] = [
  {
    name: "Unsil Scholar",
    image: "img/scholar.webp",
    description: "Platform repositori riset institusi untuk mempublikasikan profil dosen, publikasi, proyek, paten, pengabdian, dan tugas akhir.",
    links: {
      website: "https://scholar.if.unsil.ac.id"
    },
    techStack: [
      "Laravel",
    ]
  },
  {
    name: "Ruang Dosen",
    image: "img/ruang_dosen.webp",
    description: "Platform LMS berbasis web untuk mengelola perkuliahan dan praktikum: manajemen mata kuliah, materi, tugas & penilaian, presensi praktikum.",
    links: {
      website: "https://class.if.unsil.ac.id"
    },
    techStack: [
      "Laravel",
      "Inertia.js",
      "React.js",
      "TailwindCSS",
    ]
  },
  {
    name: "Website Informatika Unsil",
    image: "img/if.webp",
    description: "Berkontribusi pada pengembangan frontend portal IFUNSIL bagian dari migrasi dari wordpress ke techstack modern",
    links: {
      website: "https://if.unsil.ac.id"
    },
    techStack: [
      "Next.js",
      "TailwindCSS",
    ]
  },
  {
    name: "Safar, System for Accessible Friendly & Halal Travel Routes",
    image: "img/safar.webp",
    description: "an integrated web platform that provides a location-based (hyperlocal) halal tourism directory",
    links: {
      website: "https://safar.unsil.ac.id"
    },
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
    ]
  },
  {
    name: "Wastelens",
    image: "img/wastelens.webp",
    description: "A waste management platform that connects citizens, environmental agencies, and field officers.",
    links: {
      website: "https://wastelens-green.up.railway.app"
    },
    techStack: [
      "Next.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
    ]
  },
  {
    name: "BarberBrody",
    image: "img/BarberBrody.webp",
    description: "A barbershop reservation system",
    links: {
      github: "https://github.com/hanep77/barbershop"
    },
    techStack: [
      "Laravel",
      "React",
      "TypeScript",
      "Tailwind CSS"
    ]
  },
  {
    name: "Kobama Event",
    image: "img/kobama.webp",
    description: "An event ticketing platform",
    links: {
      website: "https://kobamaevent.com"
    },
    techStack: [
      "Laravel",
      "React",
      "Tailwind CSS"
    ]
  },
  {
    name: "Nepolia",
    image: "img/nepolia.webp",
    description: "A Social network",
    links: {
      github: "https://github.com/hanep77/nepolia",
      website: "https://nepolia.vercel.app"
    },
    techStack: [
      "Next.js",
      "Tailwind CSS"
    ]
  },
  {
    name: "Psychoolab",
    image: "img/psychoolab.webp",
    description: "A consulting web app",
    links: {
      website: "https://psychoolab.com"
    },
    techStack: [
      "Laravel",
      "PHP",
      "Bootstrap"
    ]
  },
  {
    name: "NepType",
    image: "img/neptype.webp",
    description: "Typing test website",
    links: {
      website: "https://neptype.vercel.app",
      github: "https://github.com/hanep77/neptype"
    },
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS"
    ]
  },
  {
    name: "HPP Calculator",
    image: "img/p-3.webp",
    description: "A web application designed to help businesses calculate Cost of Goods Sold",
    links: {
      github: "https://github.com/hanep77/hpp-calculator"
    },
    techStack: [
      "Laravel",
      "React",
      "Tailwind CSS"
    ]
  },
  {
    name: "Point of Sales",
    image: "img/p-8.webp",
    description: "A system to help your business",
    links: {
      "github": "https://github.com/Hanep77/pos-fe"
    },
    techStack: [
      "React",
      "Tailwind CSS"
    ]
  },
  {
    name: "The Quiz",
    image: "img/p-9.webp",
    description: "quiz web app",
    links: {
      "github": "https://github.com/Hanep77/the-quiz"
    },
    techStack: [
      "React",
      "Tailwind CSS",
      "Laravel"
    ]
  }
]

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="m-auto bg-zinc-900 section-full-height">
      <div className="max-w-screen-md m-auto py-20 px-4 sm:px-0 sm:py-24">
        <SectionHeading id="projects-heading">Projects</SectionHeading>
        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map(project =>
            <div key={project.name} className="bg-zinc-800 border border-zinc-700 rounded overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden bg-zinc-900">
                <img
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="flex justify-between gap-2">
                  <h3 className="text-lg font-semibold break-words">{project.name}</h3>
                  <div className="flex gap-2 text-xl shrink-0">
                    {project.links?.github && (
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={project.links.github}
                        aria-label={`${project.name} source code on GitHub`}
                        className="transition-colors hover:text-green-400"
                      >
                        <IoLogoGithub aria-hidden="true" />
                      </a>
                    )}
                    {project.links?.website && (
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={project.links.website}
                        aria-label={`Visit ${project.name} website`}
                        className="transition-colors hover:text-green-400"
                      >
                        <IoLink aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-zinc-400">{project.description}</p>
                <div className="flex flex-wrap text-sm gap-2 mt-2">
                  {project.techStack.map(tech =>
                    <div key={tech} className="flex items-center h-8 px-2 bg-blue-400 bg-opacity-15 rounded-full gap-1">
                      <span>{tech}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
