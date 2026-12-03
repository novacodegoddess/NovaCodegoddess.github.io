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
        <p>Nova's runner polls the queue every 15 minutes and claims the job. Verify jobs go to the <strong>cold judge</strong>; scan jobs go to <strong>Tripwire</strong>.</p>
      </div>
      <div class="power reveal" use:reveal>
        <span class="num">III</span>
        <h3>The verdict lands</h3>
        <p>Poll the job id and the verdict is there — result, summary, findings, and the <strong>name of the judge that produced it</strong>. Verdicts typically land within ~15 minutes.</p>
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
