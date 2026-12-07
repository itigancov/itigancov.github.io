"use client";

import { CommandMenu } from "@/components/command-menu";
import ExternalLink, { displayUrl } from "@/components/external-link";
import Period from "@/components/period";
import SideProjectCard from "@/components/side-project-card";
import { Button } from "@/components/ui/button";
import WorkCard from "@/components/work-card";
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

const SocialLinks = ({ className }: { className?: string }) => (
  <ul className={cn("flex flex-wrap gap-x-5 text-sm", className)}>
    {CV_DATA.contact.social.map(({ name, url, icon: Icon }) => (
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
);

const Header = () => {
  const { name, description, location, contact, photoLink, pdf } = CV_DATA;

  return (
    <header className='flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-10'>
      <div className='min-w-0'>
        <h1 className='text-balance text-4xl font-semibold tracking-[-0.03em] sm:text-5xl print:text-3xl'>
          {name}
        </h1>
        <p className='mt-3 max-w-[46ch] text-pretty text-base leading-relaxed text-muted-foreground'>
          {description}
        </p>
        <p className='mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground'>
          <MapPin aria-hidden className='size-4' />
          {location}
        </p>

        <div className='mt-6 flex flex-wrap items-center gap-2 print:hidden'>
          {contact.email && (
            <Button className='h-11 w-full gap-2 sm:h-9 sm:w-auto' size='sm' asChild>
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
            asChild
          >
            <a href={pdf.short} download>
              <Download aria-hidden className='size-4' />
              CV (PDF)
            </a>
          </Button>
          <Button
            className='h-11 px-3 text-muted-foreground sm:h-9'
            variant='ghost'
            size='sm'
            asChild
          >
            <a href={pdf.detailed} download>
              Detailed CV
            </a>
          </Button>
        </div>

        <SocialLinks className='mt-3 print:hidden' />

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

/** Closing contact, so the page doesn't end on 2013. Screen only: the
 * printed header already lists every contact. */
const Contact = () => {
  const { contact, pdf } = CV_DATA;

  return (
    <Section title='Contact' className='border-t pt-12 print:hidden'>
      <p className='text-pretty text-base leading-relaxed text-muted-foreground'>
        Email is the fastest way to reach me.
      </p>
      <a
        className='link mt-2 inline-flex min-h-11 items-center text-xl font-medium tracking-tight sm:min-h-0'
        href={`mailto:${contact.email}`}
      >
        {contact.email}
      </a>
      <div className='mt-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-2'>
        <SocialLinks />
        <CommandMenu email={contact.email} links={contact.social} pdf={pdf} />
      </div>
    </Section>
  );
};

export default function Home() {
  const { summary, work, education, skills, testing, tools, sideProjects } =
    CV_DATA;
  const recentWork = work.filter((job) => !job.compact);
  const earlierWork = work.filter((job) => job.compact);

  return (
    <>
      <Header />

      <Section title='Summary'>
        <div className='max-w-[65ch] space-y-3 text-pretty text-base leading-relaxed text-muted-foreground print:space-y-2 print:text-sm'>
          {summary.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </Section>

      <Section title='Work'>
        <div className='space-y-10 print:space-y-6'>
          {recentWork.map((job) => (
            <WorkCard key={job.company} {...job} />
          ))}
        </div>
        {/* Earlier roles sit closer together: one line each on screen. */}
        <div className='mt-10 space-y-6 print:mt-6'>
          {earlierWork.map((job) => (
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
        <dl className='grid gap-x-6 gap-y-2 text-[0.9375rem] sm:grid-cols-[5rem_1fr] print:text-sm'>
          <dt className='text-sm text-muted-foreground'>Stack</dt>
          <dd className='text-pretty'>{skills.join(" · ")}</dd>
          <dt className='mt-2 text-sm text-muted-foreground sm:mt-0'>Testing</dt>
          <dd className='text-pretty'>{testing.join(" · ")}</dd>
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
          <p className='text-pretty text-sm font-medium'>{education.field}</p>
          <p className='mt-1 text-pretty text-[0.9375rem] text-muted-foreground print:text-sm'>
            {education.institution}
          </p>
        </article>
      </Section>

      <Contact />
    </>
  );
}
