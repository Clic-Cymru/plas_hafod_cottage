'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Synchronizes <html lang="..."> with the active route locale (cy-GB vs en-GB)
 * without forcing static routes into dynamic server rendering.
 */
export function HtmlLangSync() {
  const pathname = usePathname();

  useEffect(() => {
    const isWelsh =
      pathname?.startsWith('/cy') || pathname === '/bwthyn-plas-hafod-cymraeg';
    document.documentElement.lang = isWelsh ? 'cy-GB' : 'en-GB';
  }, [pathname]);

  return null;
}
