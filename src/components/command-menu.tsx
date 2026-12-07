"use client";

import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from "@/components/ui/command";
import { usePrintContext } from "@/context/PrintContext";
import { File, FileText, LucideIcon, Mail } from "lucide-react";
import * as React from "react";

type Link = {
  name: string;
  url: string;
  icon: LucideIcon | ((props: React.SVGProps<SVGSVGElement>) => JSX.Element);
};

interface CommandMenuProps {
  email?: string;
  links: Link[];
}

export function CommandMenu({ email, links }: CommandMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [modifier, setModifier] = React.useState("⌘");
  const { printCv } = usePrintContext();

  React.useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) setModifier("Ctrl ");

    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const run = (action: () => void) => {
    setOpen(false);
    action();
  };

  const openLink = (url: string) =>
    window.open(url, "_blank", "noopener,noreferrer");

  return (
    <>
      <Button
        className='hidden gap-2 text-muted-foreground lg:inline-flex print:hidden'
        variant='ghost'
        size='sm'
        onClick={() => setOpen(true)}
        aria-keyshortcuts='Meta+K Control+K'
      >
        All actions
        <kbd className='inline-flex h-5 select-none items-center rounded border bg-muted px-1.5 text-[11px] font-medium text-foreground/80'>
          {modifier}K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder='Search actions and links…' />
        <CommandList>
          <CommandEmpty>
            Nothing matches. Try “PDF”, “email” or “GitHub”.
          </CommandEmpty>
          <CommandGroup heading='Save as PDF'>
            <CommandItem
              className='cursor-pointer gap-2'
              value='pdf detailed cv full responsibilities achievements print'
              onSelect={() => run(() => printCv(true))}
            >
              <FileText className='text-muted-foreground' />
              <span>Detailed CV</span>
              <span className='ml-auto text-xs text-muted-foreground'>
                with responsibilities and achievements
              </span>
            </CommandItem>
            <CommandItem
              className='cursor-pointer gap-2'
              value='pdf short cv basic summary print'
              onSelect={() => run(() => printCv(false))}
            >
              <File className='text-muted-foreground' />
              <span>Short CV</span>
              <span className='ml-auto text-xs text-muted-foreground'>
                summary and role descriptions
              </span>
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading='Contact'>
            {email && (
              <CommandItem
                className='cursor-pointer gap-2'
                value={`email ${email}`}
                onSelect={() =>
                  run(() => (window.location.href = `mailto:${email}`))
                }
              >
                <Mail className='text-muted-foreground' />
                <span>Email</span>
                <span className='ml-auto font-mono text-xs text-muted-foreground'>
                  {email}
                </span>
              </CommandItem>
            )}
            {links.map(({ url, name, icon: Icon }) => (
              <CommandItem
                className='cursor-pointer gap-2'
                key={url}
                value={name}
                onSelect={() => run(() => openLink(url))}
              >
                <Icon className='text-muted-foreground' />
                <span>{name}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
