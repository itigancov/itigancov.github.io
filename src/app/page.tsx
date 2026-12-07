"use client";

import { CommandMenu } from "@/components/command-menu";
import ExternalLink, { displayUrl } from "@/components/external-link";
import Period from "@/components/period";
import SideProjectCard from "@/components/side-project-card";
import { Button } from "@/components/ui/button";
import WorkCard from "@/components/work-card";
import { usePrintContext } from "@/context/PrintContext";
import { CV_DATA } from "@/data/cv";
import { cn } from "@/lib/utils";
import { Download, Mail, MapPin } from "lucide-react";
import Image from "next/image";

const Section = ({
  title,
  className,
  children
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <section className={className}>
    <h2 className='mb-6 text-2xl font-semibold tracking-tight print:mb-3 print:break-after-avoid print:text-xl'>
      {title}
    </h2>
    {children}
  </section>
);

const Header = () => {
  const { printCv } = usePrintContext();
  const { name, description, location, contact, photoLink } = CV_DATA;

  return (
    <header className='flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-10'>
      <div className='min-w-0'>
        <h1 className='text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl print:text-3xl'>
          {name}
        </h1>
        <p className='mt-3 max-w-[46ch] text-pretty text-base leading-relaxed text-muted-foreground'>
          {description}
        </p>
        <p className='mt-3 font-mono text-xs text-muted-foreground'>
          <ExternalLink
            className='gap-1.5'
            href={location.link}
            withIcon={false}
          >
            <MapPin aria-hidden className='size-3.5' />
            {location.title}
          </ExternalLink>
        </p>

        <div className='mt-6 flex flex-wrap items-center gap-2 print:hidden'>
          {contact.email && (
            <Button className='h-11 gap-2 sm:h-9' size='sm' asChild>
              <a href={`mailto:${contact.email}`}>
                <Mail aria-hidden className='size-4' />
                {contact.email}
              </a>
            </Button>
          )}
          <Button
            className='h-11 gap-2 sm:h-9'
            variant='outline'
            size='sm'
            onClick={() => printCv(true)}
          >
            <Download aria-hidden className='size-4' />
            Save as PDF
          </Button>
          <CommandMenu email={contact.email} links={contact.social} />
        </div>

        <ul className='mt-3 flex flex-wrap gap-x-5 text-sm print:hidden'>
          {contact.social.map(({ name, url, icon: Icon }) => (
            <li key={name}>
              <ExternalLink
                className='min-h-11 gap-1.5 text-muted-foreground hover:text-foreground sm:min-h-8'
                href={url}
                withIcon={false}
              >
                <Icon aria-hidden className='size-4' />
                {name}
              </ExternalLink>
            </li>
          ))}
        </ul>

        {/* Print: every contact written out, so a forwarded PDF still works. */}
        <p className='mt-3 hidden flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground print:flex'>
          {contact.email && <span>{contact.email}</span>}
          {contact.social.map(({ name, url }) => (
            <span key={name}>{displayUrl(url)}</span>
          ))}
        </p>
      </div>
      <Image
        className='size-20 shrink-0 rounded-lg object-cover sm:size-28 print:size-24'
        src={photoLink}
        alt={`Portrait of ${name}`}
        width={112}
        height={112}
        priority
      />
    </header>
  );
};

export default function Home() {
  const { shouldPrintDetails } = usePrintContext();
  const { summary, work, education, skills, tools, sideProjects } = CV_DATA;

  return (
    <>
      <Header />

      <Section title='Summary'>
        <div
          className={cn(
            "hidden max-w-[65ch] space-y-3 text-pretty text-base leading-relaxed text-muted-foreground",
            shouldPrintDetails && "print:block print:text-sm"
          )}
        >
          {summary.details.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
        <div
          className={cn(
            "max-w-[65ch] space-y-3 text-pretty text-base leading-relaxed text-muted-foreground print:text-sm",
            shouldPrintDetails && "print:hidden"
          )}
        >
          {summary.description.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </Section>

      <Section title='Work'>
        <div className='space-y-10 print:space-y-6'>
          {work.map((job) => (
            <WorkCard key={job.company} {...job} />
          ))}
        </div>
      </Section>

      <Section title='Side projects'>
        <div className='space-y-8 print:space-y-4'>
          {sideProjects.map((project) => (
            <SideProjectCard key={project.title} {...project} />
          ))}
        </div>
      </Section>

      <Section title='Skills'>
        <dl className='grid gap-x-6 gap-y-2 text-[0.9375rem] sm:grid-cols-[5rem_1fr]'>
          <dt className='text-sm text-muted-foreground'>Stack</dt>
          <dd className='text-pretty'>{skills.join(" · ")}</dd>
          <dt className='mt-2 text-sm text-muted-foreground sm:mt-0'>Tools</dt>
          <dd className='text-pretty'>{tools.join(" · ")}</dd>
        </dl>
      </Section>

      <Section title='Education'>
        <article>
          <header className='flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5'>
            <h3 className='text-pretty text-[1.0625rem] font-semibold tracking-tight'>
              {education.title}
            </h3>
            <Period time={education.time} />
          </header>
          <p className='text-sm font-medium'>{education.institution}</p>
          <p className='mt-1 text-[0.9375rem] text-muted-foreground'>
            {education.field}
          </p>
        </article>
      </Section>
    </>
  );
}
