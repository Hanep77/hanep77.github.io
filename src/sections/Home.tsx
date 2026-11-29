import Terminal from "../components/Terminal";

export default function Home() {
  return (
    <section id="home" className="relative flex border-b border-zinc-700 section-full-height section-full-height-centered">
      <div className="area bg-zinc-900" aria-hidden="true">
        <ul className="circles">
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
        </ul>
      </div>
      <div className="relative mx-auto flex w-full max-w-screen-md flex-col items-center px-4 py-20 sm:px-0 sm:py-24">
        <Terminal />
      </div>
    </section>
  )
}
