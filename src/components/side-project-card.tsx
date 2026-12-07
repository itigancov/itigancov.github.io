import ExternalLink, { displayUrl } from "@/components/external-link";
import StackLine from "@/components/stack-line";

type SideProjectCardProps = {
  description: string;
  link: string;
  stack: string[];
  title: string;
};

const SideProjectCard = ({
  description,
  link,
  stack,
  title
}: SideProjectCardProps) => (
  <article className='break-inside-avoid-page'>
    <h3 className='text-[1.0625rem] font-semibold tracking-tight'>
      <ExternalLink href={link}>{title}</ExternalLink>
    </h3>
    <p className='hidden font-mono text-xs text-muted-foreground print:block'>
      {displayUrl(link)}
    </p>
    <p className='mt-1 max-w-[65ch] text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground print:text-sm'>
      {description}
    </p>
    <StackLine className='mt-2' items={stack} />
  </article>
);

export default SideProjectCard;
