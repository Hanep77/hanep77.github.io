import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import CommandHistory from "./CommandHistory";
import TerminalInput from "./TerminalInput";

export default function Terminal() {
  const [inputs, setInputs] = useState<string[]>(["cat greet.txt"])
  const [history, setHistory] = useState<string[]>(["cat greet.txt"])
  const outputRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const output = outputRef.current
    if (output) {
      output.scrollTop = output.scrollHeight
    }
  }, [inputs])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const input = e.currentTarget.elements.namedItem("input") as HTMLInputElement | null
    if (!input) return

    const inputValue = input.value.trim()
    input.value = ""

    if (!inputValue) return

    if (inputValue === "clear") {
      setInputs([])
    } else {
      setInputs(prev => [...prev, inputValue])
    }
    setHistory(prev => [inputValue, ...prev])
  }

  return (
    <div className="bg-zinc-800/70 backdrop-blur-sm border border-zinc-700 w-full rounded">
      {/* header */}
      <div className="py-1 border-b border-zinc-700 text-center flex justify-center items-center relative">
        <p>Terminal</p>
        <div className="flex items-center gap-1 absolute right-2" aria-hidden="true">
          <span className="inline-block w-3 h-3 bg-red-500 rounded-full"></span>
          <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full"></span>
          <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
        </div>
      </div>
      {/* body */}
      <div
        ref={outputRef}
        className="block p-2 h-96 overflow-y-auto cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        <div role="log" aria-live="polite" aria-label="Terminal output">
          {inputs.map((input, index) => (
            <CommandHistory key={`${input}-${index}`} input={input} />
          ))}
        </div>
        <TerminalInput
          handleSubmit={handleSubmit}
          history={history}
          inputRef={inputRef}
        />
      </div>
    </div>
  )
}
