import { IoLogoGithub, IoLogoInstagram, IoLogoLinkedin, IoMailOutline } from "react-icons/io5";

const contacts = [
  {
    url: "https://github.com/hanep77",
    name: "hanep77",
    social: "GitHub",
    icon: IoLogoGithub
  },
  {
    url: "https://instagram.com/hanep77",
    name: "hanep77",
    social: "Instagram",
    icon: IoLogoInstagram
  },
  {
    url: "https://linkedin.com/in/yudis-sutisna",
    name: "Yudis Sutisna",
    social: "LinkedIn",
    icon: IoLogoLinkedin
  },
  {
    url: "mailto:yudishan26@gmail.com",
    name: "yudishan26@gmail.com",
    social: "Email",
    icon: IoMailOutline
  }
]

export default function Contact() {
  return (
    <div id="contact" className="sm:w-1/2 space-y-3">
      <h3 className="font-bold border-b border-zinc-700 text-center py-2">Contact</h3>
      {contacts.map(contact => (
        <a
          key={contact.social}
          href={contact.url}
          target={contact.url.startsWith("http") ? "_blank" : undefined}
          rel={contact.url.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={`${contact.social}: ${contact.name}`}
          className="group border p-2 text-sm sm:text-base rounded border-zinc-700 bg-zinc-800 flex items-center gap-4 transition-colors hover:border-green-400/60 hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-400"
        >
          <div>
            <contact.icon className="text-3xl text-zinc-300 transition-colors group-hover:text-green-400" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-zinc-400">{contact.social}</p>
            <p className="break-all">{contact.name}</p>
          </div>
        </a>
      ))}
    </div>
  )
}
