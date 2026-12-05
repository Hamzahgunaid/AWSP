'use client';

import dynamic from 'next/dynamic';

// Map preview (Brief 003 section 6): the existing Projects map component,
// with the live project data, an accessible name and scroll-wheel zoom only
// after a click or focus (Product Owner, 2026-12-05). Leaflet needs the browser.

const ProjectsMap = dynamic(() => import('@/components/Projects/ProjectsMap'), {
  ssr: false,
  loading: () => <div className="home-map__placeholder" aria-hidden="true" />,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function HomeMap({ projects, locale }: { projects: Record<string, any>[]; locale: string }) {
  return (
    <div className="home-map">
      <ProjectsMap
        projects={projects}
        locale={locale}
        label={locale === 'ar' ? 'خريطة مواقع المشاريع في عدن' : 'Map of project locations in Aden'}
        wheelZoomOnFocus
      />
    </div>
  );
}
