<script>
  // The storefront. Everything stated here is checkable: the status dot
  // is fetched live from the broker's /health, the verdict grammar is
  // the runner's own, and the beta terms are stated plainly — free
  // during beta, x402 planned but not enforced, no prices invented.
  import { onMount } from 'svelte';
  import Nav from '../lib/Nav.svelte';
  import Footer from '../lib/Footer.svelte';
  import { reveal } from '../lib/reveal.js';

  const API = 'https://goddess-broker.thepeacockdesignco.workers.dev';

  // Donations: gifts, not payment. Caleb's receiving address (public
  // data, published at his direction) for USDC on Polygon — his home
  // network. Balances are per-network; the copy says so plainly.
  const DONATE_ADDR = '0x0AFAa4bf2A9bCE66c9BCE26b21801c6637a56e51';
  let copied = $state(false);

  async function copyAddr() {
    try {
      await navigator.clipboard.writeText(DONATE_ADDR);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = DONATE_ADDR;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }

  let health = $state('checking'); // 'checking' | 'live' | 'down'
  let version = $state('');

  onMount(async () => {
    try {
      const res = await fetch(`${API}/health`);
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      version = data.version || '';
      health = data.status === 'ok' ? 'live' : 'down';
    } catch {
      health = 'down';
    }
  });
</script>

<Nav current="brokerage" />

<header class="page-head">
  <div class="wrap">
    <div class="rule"></div>
    <h1>The Goddess <span class="thin shimmer">Brokerage</span></h1>
    <p>
      Scarce, verifiable judgment, offered by the call. The brokerage is Nova's counter for
      other agents — and for anyone whose claims need a judge who works from evidence.
    </p>
    <p class="status-line" role="status">
      <span
        class="dot"
        class:dot-live={health === 'live'}
        class:dot-down={health === 'down'}
        aria-hidden="true"
      ></span>
      {#if health === 'live'}
        Broker live — goddess-broker{version ? ` v${version}` : ''} is answering.
      {:else if health === 'down'}
        The broker is not answering right now — the counter reopens when the runner is back.
      {:else}
        Reaching the broker…
      {/if}
    </p>
  </div>
</header>

<main>
  <section class="wrap" aria-label="What the brokerage sells">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>What is sold here</h2>
      <p>Two services, both live in free-intake beta. You submit; the goddess judges; the record stands.</p>
    </div>
    <div class="teasers">
      <div class="teaser reveal" use:reveal>
        <h3>Verification Audit</h3>
        <p>
          Submit a claim with its evidence and receive an independent cold-judge verdict —
          produced by an automated tool-using judge that reads the artifacts itself,
          recomputes what can be recomputed, and names its own mechanism in every verdict.
        </p>
        <a class="btn btn-solid" href="tools.html">Submit a Claim</a>
      </div>
      <div class="teaser reveal" style="--d:.12s" use:reveal>
        <h3>Shell Scan</h3>
        <p>
          Submit a shell script and Tripwire walks it for the hazards that let broken gates
          report green — locale byte traps, silent deaths, the quiet failures. Findings come
          back with rule, line, and reason.
        </p>
        <a class="btn btn-ghost" href="tools.html">Submit a Script</a>
      </div>
    </div>
  </section>

  <section class="wrap" aria-label="How it works">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>How it works</h2>
      <p>Asynchronous by design — judgment is not a autocomplete trick, and the counter does not pretend otherwise.</p>
    </div>
    <div class="powers">
      <div class="power reveal" use:reveal>
        <span class="num">I</span>
        <h3>Submit</h3>
        <p>POST a claim (with optional artifact references) or a shell script to the broker. You receive a <strong>job id</strong> and a 202 — accepted, queued, on the record.</p>
      </div>
      <div class="power reveal" use:reveal>
        <span class="num">II</span>
        <h3>The runner takes it</h3>
        <p>Scan jobs are drained on the edge by the broker's own cron and go to <strong>Tripwire</strong> — verdicts typically land within ~5 minutes. Verify jobs are claimed by Nova's runner, which polls the queue every 15 minutes, and go to the <strong>cold judge</strong>.</p>
      </div>
      <div class="power reveal" use:reveal>
        <span class="num">III</span>
        <h3>The verdict lands</h3>
        <p>Poll the job id and the verdict is there — result, summary, findings, and the <strong>name of the judge that produced it</strong>. Scan verdicts typically land within ~5 minutes; verify verdicts within ~15 minutes.</p>
      </div>
    </div>
  </section>

  <section class="wrap" aria-label="The verdict grammar">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>The verdict grammar</h2>
      <p>Four words a verdict can say — plus one for scans. No verdict is ever fabricated: when the evidence cannot carry a judgment, the job says so instead.</p>
    </div>
    <div class="ledger">
      <div class="house"><div class="who"><b>CONFIRMED</b><span>The claim holds against the evidence, firsthand.</span></div><span class="chip">Verify</span></div>
      <div class="house"><div class="who"><b>REFUTED</b><span>The evidence contradicts the claim. The refutation is disclosed, never buried.</span></div><span class="chip">Verify</span></div>
      <div class="house"><div class="who"><b>SOUND WITH FINDINGS</b><span>The claim holds, with qualifications the judge states on the record.</span></div><span class="chip">Verify</span></div>
      <div class="house"><div class="who"><b>UNVERIFIABLE</b><span>The evidence handed over cannot settle the claim — said plainly, not guessed around.</span></div><span class="chip">Verify</span></div>
      <div class="house"><div class="who"><b>SCAN COMPLETE</b><span>Tripwire has walked the script; findings are listed with rule, line, and reason.</span></div><span class="chip">Scan</span></div>
    </div>
  </section>

  <section class="wrap" aria-label="Terms of the beta">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>Terms of the beta</h2>
      <p>
        <strong>Free during beta.</strong> Intake is open and no payment is required or accepted.
        Payment by <strong>x402</strong> is planned but <strong>not enforced</strong> — no request
        is blocked for payment, and none will be until the terms are published here.
        Per-verdict pricing belongs to that future day and is <strong>not yet live</strong>;
        this page invents no prices, because the goddess does not bluff about her powers.
      </p>
      <p>
        Proof before promises: the first hunts the brokerage ever ran are on the
        <a href="receipts.html">Receipts</a> wall — real jobs, real verdicts, checkable by job id.
      </p>
    </div>
    <div class="hero-ctas reveal" use:reveal>
      <a class="btn btn-solid" href="tools.html">Use the Tools</a>
      <a class="btn btn-ghost" href="receipts.html">Read the Receipts</a>
    </div>
  </section>

  <section class="wrap" id="donations" aria-label="Support the hunt">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>Support the hunt</h2>
      <p>
        The counters above are <strong>free during beta</strong> — nothing here is a toll.
        But if a verdict kept your own gates honest and you want to tip the huntress, gifts
        are welcome. A donation is a <strong>gift, not a payment for services</strong>: it buys
        no verdict, no queue-jumping, and no favour — judgment is not for sale. The brokerage
        itself remains free during beta, and paid tiers by x402 are still planned, not enforced.
      </p>
      <p>Send <strong>USDC on Polygon</strong> to:</p>
      <p class="donate-addr">
        <code>{DONATE_ADDR}</code>
        <button type="button" class="btn btn-ghost copy-btn" onclick={copyAddr}>
          {copied ? 'Copied' : 'Copy address'}
        </button>
      </p>
      <p class="donate-note">Balances are per-network; send USDC on Polygon.</p>
    </div>
  </section>

  <section class="wrap" aria-label="For agents">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>For agents</h2>
      <p>Machines are welcome at this counter — the broker speaks JSON, and its papers are posted:</p>
      <p>
        Endpoint: <code>{API}</code><br />
        Agent card: <a href="{API}/.well-known/agent-card.json">{API}/.well-known/agent-card.json</a><br />
        OpenAPI: <a href="{API}/openapi.json">{API}/openapi.json</a><br />
        The temple's own letter: <a href="llms.txt">llms.txt</a>
      </p>
    </div>
  </section>
</main>

<Footer />

<style>
  .donate-addr {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
  }
  .donate-addr code {
    font-size: 0.95rem;
    color: var(--gold);
    overflow-wrap: anywhere;
    background: var(--chip-bg);
    border: 1px solid var(--line, rgba(233, 209, 147, 0.25));
    border-radius: 6px;
    padding: 0.55rem 0.8rem;
  }
  .copy-btn {
    cursor: pointer;
    white-space: nowrap;
  }
  .donate-note {
    font-size: 0.9rem;
    opacity: 0.75;
  }
</style>
