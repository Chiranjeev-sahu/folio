import type { ReactNode } from 'react';
import { Header, type ActivePage } from './header';
import { Footer } from './footer';
export function PageShell({ children, active = '' }: { children: ReactNode; active?: ActivePage }) {
  return <><Header active={active} /><main id="main">{children}</main><Footer /><div className="viewport-blur" aria-hidden="true"><i /><i /><i /><i /></div></>;
}
