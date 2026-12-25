import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';
import { FAMILY_SEATS, MEMBER_PLANS, money, TRIAL_DAYS } from '@/content/membership';

export const metadata: Metadata = { title: 'Terms and refunds', description: 'The terms for using Selah and Selah Plus, including the free trial, renewals, cancelling and refunds.' };
const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL, seller = process.env.NEXT_PUBLIC_SELLER_NAME;

export default function Page() {
  return (
    <Shell>
      <PageHead title="Terms and refunds" lede="Short, and in plain English." symbol="tablets" />
      <div className="wrap body narrow prose">
        <h2>Who we are</h2>
        <p>Selah is run by {seller || 'its owner'}. {contact ? <>You can reach us at {contact}.</> : 'Contact details are given in the emails we send you.'}</p>
        <h2>Using Selah</h2>
        <p>Selah is for personal use, and you may use it with your family, class or church group. Please don’t copy the recordings, resell the printables or try to break the site. You need to be 13 or older to have an account.</p>
        <h2>Selah Plus</h2>
        <p>The plans are {MEMBER_PLANS.map((p) => `${p.name.toLowerCase()} at ${money(p.price)} a ${p.per}`).join(', ')}. The family plan covers up to {FAMILY_SEATS} people. Tax may be added where the law asks for it.</p>
        <p>Your first {TRIAL_DAYS} days are free, once for each person. If you don’t cancel before they end, your card is charged and the plan renews every month or year until you cancel.</p>
        <h2>Cancelling</h2>
        <p>Cancel at any time on the Selah Plus page. You keep access until the end of the time you have paid for. If you cancel during the free trial you pay nothing.</p>
        <h2>Refunds</h2>
        <p>If Selah Plus isn’t right for you, ask within 30 days of any charge and we’ll refund it in full. This is on top of any rights the law gives you.</p>
        <h2>Payments</h2>
        <p>Payments are handled by our payment partner. We never see or store your card number. Where Paddle.com processes the order, Paddle is the Merchant of Record, and it also handles order questions and returns.</p>
        <h2>Gifts</h2>
        <p>Gifts through PayPal are separate from Selah Plus. They are not a purchase, they do not renew, and because Selah is not a registered charity they are not tax deductible. If you gave by mistake, ask within 30 days and we’ll send it back.</p>
        <h2>What Selah is not</h2>
        <p>Selah offers prayer and Bible reading. It is not medical, legal or mental health advice, and Selah AI can be wrong. In an emergency call your local emergency number. In the US you can call or text 988 if you are in crisis.</p>
        <h2>Changes</h2>
        <p>If we change a price, we’ll tell members by email at least 30 days before it applies to them.</p>
      </div>
    </Shell>
  );
}
