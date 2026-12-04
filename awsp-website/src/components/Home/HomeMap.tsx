'use client';

import dynamic from 'next/dynamic';

// Map preview (Brief 003 section 6): the existing Projects map component,
// unchanged, with the live project data. Leaflet needs the browser.

const ProjectsMap = dynamic(() => import('@/components/Projects/ProjectsMap'), {
  ssr: false,
  loading: () => <div className="home-map__placeholder" aria-hidden="true" />,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function HomeMap({ projects, locale }: { projects: Record<string, any>[]; locale: string }) {
  return (
    <div className="home-map">
      <ProjectsMap projects={projects} locale={locale} />
    </div>
  );
}
