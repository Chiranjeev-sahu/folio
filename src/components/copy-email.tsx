import { Check } from '@phosphor-icons/react/dist/ssr/Check';
import { Copy } from '@phosphor-icons/react/dist/ssr/Copy';
import { person } from '@/data/content';
import { ButtonFace } from './primitives';

/* app.js copies the address, then shows the tick and the new label for a moment. */
export function CopyEmail({ quiet = false }: { quiet?: boolean }) {
  return <button type="button" className={quiet ? 'button quiet' : 'button'} data-copy-email={person.email} aria-label={quiet ? undefined : 'Copy email address'}><ButtonFace><span className="copy-icon" aria-hidden="true"><Copy weight="bold" /><Check weight="bold" /></span><span data-copy-label="">Copy email</span></ButtonFace></button>;
}
