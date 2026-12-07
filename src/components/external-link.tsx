import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

/** Shared "Opens in a new tab" description, rendered once in the layout.
 * A description, not part of the name, so headings that hold a link read cleanly. */
export const NEW_TAB_HINT_ID = "new-tab-hint";

type ExternalLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Show the ↗ marker after the text. */
  withIcon?: boolean;
};

const ExternalLink = ({
  href,
  children,
  className,
  withIcon = true
}: ExternalLinkProps) => (
  <a
    className={cn("link group inline-flex items-center gap-1", className)}
    href={href}
    target='_blank'
    rel='noreferrer noopener'
    aria-describedby={NEW_TAB_HINT_ID}
  >
    {children}
    {withIcon && (
      <ArrowUpRight
        aria-hidden
        className='size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-phosphor print:hidden'
      />
    )}
  </a>
);

/** "https://www.example.com/path/" → "example.com/path", for print. */
export const displayUrl = (url: string) =>
  url.replace(/^(https?:\/\/)?(www\.)?/, "").replace(/\/$/, "");

export default ExternalLink;
