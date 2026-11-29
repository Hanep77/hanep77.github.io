import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export default function SectionHeading({ children, id, className = "" }: SectionHeadingProps) {
  return (
    <h2 id={id} className={`text-2xl font-bold text-center mb-5 ${className}`.trim()}>
      :<span className="text-blue-400">~</span>
      <span className="text-green-400">$</span>
      {children}
    </h2>
  )
}
