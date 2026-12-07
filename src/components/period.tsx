/** "2024 - Present" → "2024 – Present", with the ongoing end lit in phosphor. */
const Period = ({ time }: { time: string }) => {
  const [start, end] = time.split(/\s*-\s*/);
  const isCurrent = end === "Present";

  return (
    <p className='whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground'>
      {start}
      {end && (
        <>
          {" – "}
          <span className={isCurrent ? "font-medium text-phosphor" : undefined}>
            {end}
          </span>
        </>
      )}
    </p>
  );
};

export default Period;
