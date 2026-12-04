'use client';

import dynamic from 'next/dynamic';

const DistrictMap = dynamic(
  () => import('./DistrictMap'),
  {
    ssr: false,
    loading: () => (
      <div style={{
        height: '380px', width: '100%', borderRadius: '12px',
        background: 'linear-gradient(180deg, var(--blue-50), var(--line))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--text-muted)', fontSize: '14px',
        fontFamily: 'inherit',
      }}>
        Loading map...
      </div>
    ),
  }
);

export default DistrictMap;
