import { Fragment } from 'react';

/* Splits a heading so its words can come into focus one after another. It still reads as plain text. */
export function Words({ children }: { children: string }) {
  return children.split(' ').map((word, index) => <Fragment key={index}>{index > 0 && ' '}<span className="word" style={{ '--i': index }}>{word}</span></Fragment>);
}
/* A section heading that comes into focus when it is scrolled to. */
export function Heading({ children }: { children: string }) {
  return <h2 data-words=""><Words>{children}</Words></h2>;
}
