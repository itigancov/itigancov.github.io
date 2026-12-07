import ExternalLink from "@/components/external-link";
import Period from "@/components/period";
import StackLine from "@/components/stack-line";
import { usePrintContext } from "@/context/PrintContext";
import { cn } from "@/lib/utils";

type PrintList = {
  title: string;
  content: string[];
};

type WorkCardProps = {
  title: string;
  company: string;
  link: string;
  time: string;
  description: string;
  stack: string[];
  product?: {
    title: string;
    link: string;
  };
  print: {
    responsibilities: PrintList;
    achievements?: PrintList;
  };
};

const PrintDetails = ({ list }: { list?: PrintList }) => {
  if (!list || list.content.length === 0) return null;

  return (
    <div className='text-sm text-muted-foreground'>
      <p className='font-semibold text-foreground'>{list.title}</p>
      <ul className='list-disc space-y-0.5 pl-4 marker:text-muted-foreground'>
        {list.content.map((item) => (
          <li key={item}>{item.trim()}</li>
        ))}
      </ul>
    </div>
  );
};

const WorkCard = ({
  company,
  description,
  link,
  time,
  title,
  stack,
  product,
  print
}: WorkCardProps) => {
  const { shouldPrintDetails } = usePrintContext();

  return (
    <article>
      <header className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 print:break-after-avoid'>
        <h3 className='text-[1.0625rem] font-semibold tracking-tight'>
          <ExternalLink href={link}>{company}</ExternalLink>
        </h3>
        <Period time={time} />
      </header>
      <p className='text-pretty text-sm font-medium'>{title}</p>

      <p
        className={cn(
          "mt-2 max-w-[65ch] text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground",
          shouldPrintDetails && "print:hidden"
        )}
      >
        {description}
      </p>

      <div
        className={cn(
          "mt-2 hidden space-y-3",
          shouldPrintDetails && "print:block"
        )}
      >
        <PrintDetails list={print.responsibilities} />
        <PrintDetails list={print.achievements} />
      </div>

      {product && (
        <p className='mt-2 text-sm text-muted-foreground'>
          Product:{" "}
          <ExternalLink className='text-foreground' href={product.link}>
            {product.title}
          </ExternalLink>
        </p>
      )}

      <StackLine className='mt-2' items={stack} />
    </article>
  );
};

export default WorkCard;
