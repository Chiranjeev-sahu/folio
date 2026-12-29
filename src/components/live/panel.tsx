import type { ReactNode } from 'react';

/* A raised surface. app.js lights the edge nearest the pointer. */
export function Panel({ as: Tag = 'article', className = '', children, ...rest }: { as?: 'article' | 'section' | 'div'; className?: string; children: ReactNode; id?: string; 'aria-label'?: string; [data: `data-${string}`]: string | undefined }) {
  return <Tag className={`panel rise ${className}`} {...rest}>{children}</Tag>;
}
