'use client';

import { useState } from 'react';
import { useCount, usePlay } from './use-play';

/* A number that rolls to each new value. Screen readers only ever hear the value itself. */
export function Rolling({ value }: { value: number }) {
  const [first] = useState(value), ref = useCount(value, 420);
  return <><span aria-hidden="true" ref={ref}>{first}</span><span className="sr-only">{value}</span></>;
}

/* A project figure such as 36, 81% or 3/11. Its leading number counts up the first time it is seen. */
export function Figure({ value }: { value: string }) {
  const [, digits, rest] = value.match(/^(\d+)(.*)$/)!;
  const { ref, phase } = usePlay<HTMLSpanElement>(1), number = useCount(phase === 'wait' ? 0 : Number(digits), phase === 'play' ? 900 : 0);
  return <span ref={ref}><span className="sr-only">{value}</span><span aria-hidden="true"><span ref={number}>{digits}</span>{rest}</span></span>;
}
