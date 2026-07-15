'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export function SmartPropertyWidget({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let attempts = 0;

    const tryInit = () => {
      if (cancelled) return;
      const rs = window.RealtySoft;
      if (rs?.reinit) return rs.reinit();
      if (rs?.init)   return rs.init();
      if (rs?.refresh) return rs.refresh();
      if (attempts++ < 40) setTimeout(tryInit, 150); // wait up to 6s for loader
    };

    tryInit();
    return () => { cancelled = true; };
  }, [pathname]);

  return <div>{children}</div>;
}
