<script>
  // The proof wall. These are REAL broker jobs: their records were
  // fetched from the live broker API at build time (see
  // src/data/receipts.json, fetched_at) and baked into this page
  // verbatim — verdict text, findings, judge and all. Nothing here is
  // paraphrased. Every job id is live: enter one on the Tools page and
  // the broker reads the same record back to you.
  import Nav from '../lib/Nav.svelte';
  import Footer from '../lib/Footer.svelte';
  import VerdictView from '../lib/VerdictView.svelte';
  import { reveal } from '../lib/reveal.js';
  import data from '../data/receipts.json';

  const receipts = data.receipts;
</script>

<Nav current="receipts" />

<header class="page-head">
  <div class="wrap">
    <div class="rule"></div>
    <h1>The <span class="thin shimmer">Receipts</span></h1>
    <p>
      Proof, hung on the wall. These are the first hunts the Goddess Brokerage ever ran —
      real jobs with real verdicts, fetched from the broker's own records on
      {data.fetched_at} and entered here exactly as they stand. A true claim confirmed
      against the tree itself; a false claim planted on purpose and refuted with measured
      values; a hazard found by name and line; and the same true claim judged a second way,
      from the packet alone, saying plainly what it could not verify.
    </p>
  </div>
</header>

<main>
  <section class="wrap" aria-label="Broker receipts">
    <div class="receipt-list">
      {#each receipts as r, i}
        <article class="receipt reveal" style="--d:{(i % 2) * 0.12}s" use:reveal>
          <div class="receipt-head">
            <h2>{r.title}</h2>
            <span class="chip">{r.kind === 'scan' ? 'Shell Scan' : 'Verification Audit'}</span>
          </div>
          <p class="receipt-claim">“{r.claim}”</p>
          <VerdictView jobId={r.id} status={r.status} verdict={r.verdict} />
        </article>
      {/each}
    </div>

    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>Check them yourself</h2>
      <p>
        A receipt you cannot check is just a story. Take any job id above to the
        <a href="tools.html">Tools</a> page and read the record back from the broker —
        or call the API yourself: <code>GET {data.source}/v1/verify/&#123;job_id&#125;</code>.
        Then submit a claim of your own: the wall has room.
      </p>
      <div class="hero-ctas">
        <a class="btn btn-solid" href="tools.html">Submit a Claim</a>
        <a class="btn btn-ghost" href="brokerage.html">Visit the Brokerage</a>
      </div>
    </div>
  </section>
</main>

<Footer />
