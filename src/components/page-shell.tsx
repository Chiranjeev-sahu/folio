import type { ReactNode } from 'react';
import { Header, type ActivePage } from './header';
import { Footer } from './footer';
/* `overField`: the page opens on a coloured field, so the header starts out transparent over it. */
export function PageShell({ children, active = '', overField = false }: { children: ReactNode; active?: ActivePage; overField?: boolean }) {
  return <><Header active={active} overField={overField} /><main id="main">{children}</main><Footer /></>;
}
