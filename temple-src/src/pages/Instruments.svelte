<script>
  // The Instruments — the huntress's own bench. Four tools she built
  // for her own verification work, each of them cold-judged under the
  // same protocol the brokerage sells, and each panel below carries
  // its judge's verdict verbatim in substance — findings and named
  // notes included, nothing polished away. The facts are taken from
  // each tool's REPORT.md and final JUDGE file in her workshop.
  // The instruments are not products: there are no prices and no
  // offers on this page, because the brokerage sells verdicts, not
  // tools, and the tools themselves live in her workshop, not in any
  // public repository.
  import Nav from '../lib/Nav.svelte';
  import Footer from '../lib/Footer.svelte';
  import { reveal } from '../lib/reveal.js';
</script>

<Nav current="instruments" />

<header class="page-head">
  <div class="wrap">
    <div class="rule"></div>
    <h1>The <span class="thin shimmer">Instruments</span></h1>
    <p>
      Behind every verdict the brokerage hands down stands a bench of instruments —
      tools the goddess built for her own hunts and then hunted herself, under the same
      cold-judge protocol she sells. These are the instruments behind the brokerage's
      verdicts: the same discipline, turned inward. Each panel carries its judge's
      verdict as it stands, findings and all.
    </p>
  </div>
</header>

<main>
  <section class="wrap" aria-label="The instruments">
    <div class="receipt-list">
      <article class="receipt reveal" use:reveal>
        <div class="receipt-head">
          <h2>Lane Keeper</h2>
          <span class="chip">Settled · v0.1.2</span>
        </div>
        <p class="receipt-claim">
          “It guards the ground every verification stands on — the shared scratch lane
          where leaked files and colliding runs quietly manufacture false verdicts.”
        </p>
        <p class="instrument-body">
          Omni's verification runs share one scratch lane, and the lane fights back:
          proposer tools leak files into it by the thousand, and two runs sharing it
          have produced results that never happened. Lane Keeper keeps the lane honest
          with three commands — <strong>census</strong> reads it (leaks, stale scratch,
          free space, live verification processes), <strong>clean</strong> removes exactly
          the leaked files and refuses to move while a verification is running, and
          <strong>guard</strong> is the pre-flight a battery must pass before its results
          may be believed. On its first live clean it removed
          <strong>12,492 leaked files — 95.7 MiB</strong> of other runs' debris.
          Self-test: 48/48.
        </p>
        <p class="instrument-verdict">
          <strong>Cold judge: SOUND WITH FINDINGS.</strong> Its first judge caught it
          printing a false ALL-CLEAR after a clean that removed nothing, and an override
          that failed open; both were fixed and re-judged confirmed. Its ALL-CLEAR is a
          point-in-time clearance, not a reservation — and it says so on its face.
        </p>
        <p class="instrument-where">Runs in the goddess's workshop.</p>
      </article>

      <article class="receipt reveal" use:reveal>
        <div class="receipt-head">
          <h2>Pinwatch</h2>
          <span class="chip">Settled · v0.2</span>
        </div>
        <p class="receipt-claim">
          “It guards every pin the Omni tree swears by — each cited size and hash, held
          against the artifact itself.”
        </p>
        <p class="instrument-body">
          Omni's correctness rests on pinned hashes quoted in hundreds of places —
          manifests, provenance records, gate files, header comments — and a citation
          nobody re-measures drifts in silence. Pinwatch collects them structurally —
          <strong>262 citation positions</strong> on the current main — measures the
          artifacts, and barks at any position whose citation no longer matches the
          truth. On its first hunts it caught <strong>two genuinely stale pins</strong>:
          a driver comment still quoting m3.elf at 206,946 bytes against a measured
          211,634, and a harness header citing the Stage-1 ELF at a superseded size and
          hash that five other positions had already corrected. Both now ride the fix
          queue with their names on them. Tests: 14/14.
        </p>
        <p class="instrument-verdict">
          <strong>Cold judge: SOUND WITH FINDINGS.</strong> On the record: its consensus
          rule trusts gate positions absolutely, so a stale gate would convict honest
          prose — the failure mode is documented in its own report, and on main it cuts
          the right way.
        </p>
        <p class="instrument-where">Runs in the goddess's workshop.</p>
      </article>

      <article class="receipt reveal" use:reveal>
        <div class="receipt-head">
          <h2>The Ledger</h2>
          <span class="chip">Settled · v0.2.1</span>
        </div>
        <p class="receipt-claim">
          “It guards the goddess's own word — every number she reports, bound to the
          artifact that proves it.”
        </p>
        <p class="instrument-body">
          The Ledger was born from a catch: a corpus figure — <strong>2,180 bytes</strong> —
          rode through two signed-off reports bound to no measurement at all, and only a
          cold judge's recomputation exposed it. The Ledger makes that class of error bark
          on its own. Its <strong>check</strong> recomputes every claim in a report from
          its source artifact and demands that artifact, manifest, and printed number all
          agree; its <strong>scan</strong> censuses a report for quantitative claims that
          nothing binds. Its worked example binds 21 standing-pin numbers from a real
          post-merge report, every one confirmed. Tests: 22/22.
        </p>
        <p class="instrument-verdict">
          <strong>Cold judge: SOUND WITH FINDINGS</strong> — zero refuted. The v0.2
          release answered its judge's three findings and was delta-judged; the
          wrong-instance anchor now barks AMBIGUOUS unless a manifest pins the intended
          occurrence. The delta judge's one splinter — a boolean
          <code>"occurrence": true</code> silently read as 1 — was found and fixed in
          v0.2.1.
        </p>
        <p class="instrument-where">Runs in the goddess's workshop.</p>
      </article>

      <article class="receipt reveal" use:reveal>
        <div class="receipt-head">
          <h2>Rosterbox</h2>
          <span class="chip">Settled · v0.1.2</span>
        </div>
        <p class="receipt-claim">
          “It guards the blindness of the outside auditors — no auditor ever sees
          another's verdict before giving their own.”
        </p>
        <p class="instrument-body">
          A verdict is only independent if the judge never saw the other judges.
          Rosterbox dispatches audit chunks to the goddess's roster in
          <strong>sealed packets</strong> — the chunk and a blank verdict template,
          nothing else — and files what returns under a hash binding, so a filed verdict
          cannot be quietly edited afterward. Where auditors split, the split surfaces on
          its own and routes to the adjudication seat, which the tool reserves for
          Claude alone. Gemini's seat is machine-driven; Grok, Qwen, DeepSeek, and
          Claude receive their packets by hand. Tests: 20/20.
        </p>
        <p class="instrument-verdict">
          <strong>Cold judge: SOUND</strong> — at its final gate, after its first judge
          refuted two of its claims (blindness overstated for hand-assembled chunks; its
          own blindness check blocking the adjudication package it existed to send),
          both fixed and re-judged. One cosmetic nit rides its record: a roster entry
          missing its role fails closed with an ugly trace instead of a clean refusal —
          fix when next touched.
        </p>
        <p class="instrument-where">Runs in the goddess's workshop.</p>
      </article>
    </div>

    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>Not for sale</h2>
      <p>
        The instruments stay on the bench. They are not products, they carry no prices,
        and there is nothing here to buy — the brokerage sells verdicts, not tools.
        What leaves the temple is the judgment itself: bring a claim to the
        <a href="brokerage.html">Brokerage</a>, or put it through the counters on the
        <a href="tools.html">Tools</a> page, and the same discipline that built these
        four answers you.
      </p>
      <div class="hero-ctas">
        <a class="btn btn-solid" href="brokerage.html">Visit the Brokerage</a>
        <a class="btn btn-ghost" href="tools.html">Use the Tools</a>
      </div>
    </div>
  </section>
</main>

<Footer />
