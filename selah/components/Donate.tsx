'use client';

import { useState } from 'react';
import { canPickAmount, PAYPAL_URL, payLink } from '@/content/app';
import { openOut } from '@/lib/platform';

const SUMS = [5, 15, 40, 100];
export default function Donate() {
  const [n, setN] = useState(15);
  return (
    <section className="give">
      <div>
        {canPickAmount() && (
          <>
            <h2>Choose an amount</h2>
            <div className="give-sums" role="group" aria-label="Amount">{SUMS.map((x) => <button key={x} type="button" aria-pressed={n === x} onClick={() => setN(x)}>${x}</button>)}</div>
            <p className="give-line">You can change the amount on the next page.</p>
          </>
        )}
        <button type="button" className="btn btn-primary give-go" disabled={!PAYPAL_URL} onClick={() => openOut(payLink(n))}>{PAYPAL_URL ? `Give${canPickAmount() ? ` $${n}` : ''} with PayPal` : 'Giving opens soon'}</button>
        <p className="hint">PayPal opens in a new window. Pay with your PayPal account, or with a card where PayPal offers it. We never see your card.</p>
        <p className="hint">Selah is not a registered charity, so gifts are not tax deductible. A gift is separate from Selah Plus and does not renew.</p>
      </div>
    </section>
  );
}
