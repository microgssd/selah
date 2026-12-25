'use client';

import Link from 'next/link';
import { BENEFITS, MEMBER_PLANS, money, TRIAL_DAYS } from '@/content/membership';
import { useMember } from '@/lib/member';
import { useItems } from '@/lib/store';
import { LockIcon } from './Player';
import Symbol from './Symbol';

/** Members see what is theirs and open it. Everyone else sees what is inside. */
export default function Benefits() {
  const me = useMember();
  const [jour] = useItems<boolean>('jour:'), [chat] = useItems<unknown>('chat:');
  const used: Record<string, string> = { journey: Object.keys(jour).length ? `You’ve finished ${Object.keys(jour).length} of 77 days` : '', chat: Object.keys(chat).length ? `${Object.keys(chat).length} saved ${Object.keys(chat).length === 1 ? 'chat' : 'chats'}` : '' };
  const plan = MEMBER_PLANS.find((p) => p.id === me.plan);
  return (
    <>
      <section className={`ben-top${me.member ? ' in' : ''}`}>
        {me.member ? <><p><b>All of this is open to you.</b> You’re on the {plan?.name ?? ''} plan. Thank you for keeping Selah going.</p><Link className="btn btn-primary" href="/membership">Manage membership</Link></> : <><p><b>See it all before you decide.</b> Try everything free for {TRIAL_DAYS} days, then {money(MEMBER_PLANS[1].price / 12)} a month, billed yearly.</p><Link className="btn btn-primary" href="/membership">Start free</Link></>}
      </section>
      <ul className="bens">
        {BENEFITS.map((b) => (
          <li key={b.id}>
            <Symbol s={b.symbol} size={104} />
            <div><h2>{b.name}</h2><p>{b.line}</p><small>{(me.member && used[b.id]) || b.tip}</small></div>
            <Link className={`btn ${me.member ? 'btn-sun' : 'btn-ghost'}`} href={b.href}>{!me.member && <LockIcon />}{me.member ? b.open : 'Look inside'}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
