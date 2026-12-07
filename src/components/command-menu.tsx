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
  pdf: { short: string; detailed: string };
}

/** ⌘K / Ctrl+K palette. Its trigger lives in the footer, desktop only. */
export function CommandMenu({ email, links, pdf }: CommandMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [modifier, setModifier] = React.useState("⌘");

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

  const download = (url: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = "";
    a.click();
  };

  return (
    <>
      <Button
        className='hidden h-8 gap-2 px-2 text-muted-foreground lg:inline-flex print:hidden'
        variant='ghost'
        size='sm'
        onClick={() => setOpen(true)}
        aria-keyshortcuts='Meta+K Control+K'
      >
        Quick actions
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
          <CommandGroup heading='Download'>
            <CommandItem
              className='cursor-pointer gap-2'
              value='download cv pdf short resume'
              onSelect={() => run(() => download(pdf.short))}
            >
              <File className='text-muted-foreground' />
              <span>CV</span>
              <span className='ml-auto text-xs text-muted-foreground'>
                PDF · summary and roles
              </span>
            </CommandItem>
            <CommandItem
              className='cursor-pointer gap-2'
              value='download detailed cv pdf full responsibilities achievements resume'
              onSelect={() => run(() => download(pdf.detailed))}
            >
              <FileText className='text-muted-foreground' />
              <span>Detailed CV</span>
              <span className='ml-auto text-xs text-muted-foreground'>
                PDF · responsibilities and achievements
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
