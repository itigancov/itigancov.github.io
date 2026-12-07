import { cn } from "@/lib/utils";

/** Technologies as one quiet mono line: "TypeScript · React · Jest". */
const StackLine = ({
  items,
  className
}: {
  items: string[];
  className?: string;
}) => {
  if (items.length === 0) return null;

  return (
    <p
      className={cn(
        "font-mono text-xs leading-relaxed text-muted-foreground",
        className
      )}
    >
      <span className='sr-only print:not-sr-only print:font-sans print:font-semibold print:text-foreground'>
        Stack:{" "}
      </span>
      {items.join(" · ")}
    </p>
  );
};

export default StackLine;
