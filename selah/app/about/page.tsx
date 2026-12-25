import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Shell from '@/components/Shell';

export const metadata: Metadata = { title: 'About and sources', description: 'What Selah is for, how it treats different traditions and where its texts come from.' };

export default function Page() {
  return (
    <Shell>
      <PageHead title="About Selah" lede="Selah is a small word in the Psalms. Nobody is quite sure what it means, but many think it means “stop, and listen”." symbol="cross" />
      <div className="wrap body narrow prose">
        <h2>What it is for</h2>
        <p>Selah helps you read the Bible, pray through the day and keep the Christian year. Reading, prayer times, plans and the quiz are free, and none of them needs an account.</p>
        <h2>For every tradition</h2>
        <p>Selah does not belong to one church. Where Christians differ, on communion, baptism, Mary or the calendar, we say who believes what and leave the choice to you. If we have described your tradition badly, we want to put it right. The gold, white and red are borrowed from Rome, but Selah is not connected to the Vatican or any church.</p>
        <h2>Where the texts come from</h2>
        <ul>
          <li><b>King James Version.</b> In the public domain in the United States and most of the world. In the United Kingdom printing it is controlled by the Crown.</li>
          <li><b>Berean Standard Bible.</b> Dedicated to the public domain by its publishers.</li>
          <li><b>World English Bible.</b> In the public domain.</li>
          <li><b>Creeds and collects.</b> Mostly from the Book of Common Prayer, 1662. Each prayer names its source.</li>
          <li><b>Stories, guides, holy days and quiz.</b> Written for Selah, with links to the Bible passages behind them.</li>
          <li><b>Pictures and symbols.</b> Drawn for Selah.</li>
        </ul>
        <h2>The voices</h2>
        <p>Every recording comes in two AI voices, Anna and Thomas, made by computer with Supertonic from the words you can read on the page. You choose which one you hear. If you hear a name said badly, please tell us. Rain, sea and chords are made by your own device.</p>
        <h2>Dates</h2>
        <p>Feast days follow the Western calendar and are calculated for each year. Orthodox Easter and the January date for Christmas are listed as well. Your own church may move some feasts to a Sunday, so check with them.</p>
        <h2>Selah AI</h2>
        <p>Selah AI looks up verses before it quotes them, but it can still be wrong. It is not a pastor, a doctor or a counselor. Please read the passages for yourself, and talk to people you trust.</p>
      </div>
    </Shell>
  );
}
