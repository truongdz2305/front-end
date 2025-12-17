// apps/web/app/(account)/reset-password/page.jsx
import { Suspense } from 'react';
import Client from './Client';

export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Client />
    </Suspense>
  );
}
