import { useState } from "react";
import type { FormEvent, KeyboardEvent, RefObject } from "react";

interface TerminalInputProps {
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void,
  history: string[],
  inputRef: RefObject<HTMLInputElement>
}

export default function TerminalInput({ handleSubmit, history, inputRef }: TerminalInputProps) {
  const [historyIndex, setHistoryIndex] = useState<number>(-1)

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const input = e.currentTarget

    // handle ArrowUp key input
    if (e.key === "ArrowUp") {
      e.preventDefault()
      if (history.length === 0) return

      const currentHistoryIndex = Math.min(historyIndex + 1, history.length - 1)
      input.value = history[currentHistoryIndex] ?? ""
      setHistoryIndex(currentHistoryIndex)
      return
    }

    // handle ArrowDown key input
    if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex === -1) return

      const currentHistoryIndex = historyIndex - 1
      input.value = currentHistoryIndex >= 0 ? history[currentHistoryIndex] ?? "" : ""
      setHistoryIndex(currentHistoryIndex)
      return
    }

    // handle Enter key input
    if (e.key === "Enter") {
      setHistoryIndex(-1)
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-1">
        <label htmlFor="input" className="shrink-0"><span className="text-green-300">hanep:</span><span className="text-blue-300">~</span>$ </label>
        <input
          ref={inputRef}
          onKeyDown={handleKey}
          type="text"
          id="input"
          name="input"
          aria-label="Terminal command"
          className="min-w-0 flex-grow bg-transparent outline-none"
          autoCorrect="off"
          spellCheck="false"
          autoComplete="off"
          autoCapitalize="off"
        />
      </form>
    </div>
  )
}
