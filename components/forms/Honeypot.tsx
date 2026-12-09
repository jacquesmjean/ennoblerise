'use client';

import { useEffect, useState } from 'react';

/**
 * Two quiet bot traps.
 * 1. A field no person sees or fills. Bots that auto-complete every input fill it.
 * 2. A marker that stays "1" for the first 3 seconds after the form appears.
 *    People cannot fill a form that fast; scripts do.
 * Either one makes the database file the submission as spam instead of opening
 * a ticket for a human to answer. Nothing is stored from these fields.
 */
export default function Honeypot() {
  const [fast, setFast] = useState('1');
  useEffect(() => {
    const t = setTimeout(() => setFast('0'), 3000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
      <label htmlFor="website">Website</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      <input type="hidden" name="t_fast" value={fast} readOnly />
    </div>
  );
}
