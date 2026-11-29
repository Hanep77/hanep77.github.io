import type { ReactNode } from "react";

const greeting = (
  <>
    <p>hi!</p>
    <p>i'm Yudis Sutisna</p>
    <p>a passionate Web Developer with a love for coding,</p>
    <p>problem-solving, and building meaningful projects.</p>
    <p className="mt-2 text-zinc-400">
      Type <span className="text-green-300">help</span> to see available commands.
    </p>
  </>
)

const help = (
  <div className="text-zinc-300">
    <p>Available commands:</p>
    <ul className="ml-4 list-disc">
      <li><span className="text-green-300">cat greet.txt</span> — show a short introduction</li>
      <li><span className="text-green-300">whoami</span> — show who I am</li>
      <li><span className="text-green-300">ls</span> — list files</li>
      <li><span className="text-green-300">clear</span> — clear the terminal</li>
    </ul>
  </div>
)

export default function CommandHistory({ input }: { input: string }) {
  const command = input.trim()
  let output: ReactNode

  switch (command) {
    case "cat greet.txt":
      output = greeting
      break
    case "help":
      output = help
      break
    case "whoami":
      output = (
        <p>
          Yudis Sutisna — a web developer who enjoys building useful things for the web.
        </p>
      )
      break
    case "ls":
      output = <p className="text-zinc-300">greet.txt</p>
      break
    default:
      output = (
        <p className="text-red-400">
          command not found: {command}. Type <span className="text-green-300">help</span> for available commands.
        </p>
      )
  }

  return (
    <div className="mb-1">
      <div className="flex gap-1 break-all">
        <span className="shrink-0"><span className="text-green-300">hanep:</span><span className="text-blue-300">~</span>$</span>
        <span>{command}</span>
      </div>
      {output}
    </div>
  )
}
