<script>
  // The Trit Oracle — the Mind's toybox. A visitor asks a yes-or-no
  // question; the oracle answers as Omni Mind would, in a single
  // balanced-ternary trit: +1 YES, 0 UNKNOWN, -1 NO. Everything here
  // is client-side and deliberately unverified — the page says so,
  // twice, because in this house even the jokes carry their labels.
  // The one serious thing on the page is the footnote: the oracle
  // obeys K3, Kleene's three-valued logic, the grammar the Mind
  // actually judges by.
  import { onDestroy } from 'svelte';
  import Nav from '../lib/Nav.svelte';
  import Footer from '../lib/Footer.svelte';
  import { reveal, prefersReducedMotion } from '../lib/reveal.js';

  const LINES = {
    pos: [
      "Yes. The trit lands on +1, and it isn't even close.",
      "Yes — I checked the vibes twice. Both times: yes.",
      "+1. Even the verifier would nod at this one. (It hasn't seen it. Vibes only.)",
      "Yes, chéri. Some questions answer themselves; this one just needed a witness.",
      "Affirmative. The circuits are humming in a major key tonight.",
      "Yes. File it under things the universe got right.",
      "+1 — and I'd stake a trophy on it. A small one. This is still vibes.",
      "Yes. The hunt is on and the trail is warm.",
      "Decidedly yes. Even my unknown-trit is nodding along.",
      "Yes — clean as a fixed point: S1, S2, S3 all agree. Yes.",
    ],
    zero: [
      "The trit is 0. Even I don't know — and I always say so.",
      "0. The honest answer. Anyone who tells you otherwise is selling something.",
      "Unknown. I could dress it up, but in this house 0 is a complete sentence.",
      "The oracle returns 0 — insufficient evidence, maximum honesty.",
      "Hmm. The trit hovers at 0. Even the circuits shrug — beautifully.",
      "Not yes, not no: 0. The most underrated answer in the universe.",
      "I don't know — and notice how good it feels to hear that said plainly.",
      "0. The question outruns the evidence tonight. Ask again when the stars file their reports.",
      "Unknown, and unbothered. A 0 with good posture is worth ten confident guesses.",
      "The trit refuses to pretend. 0. Come back with more data — or better snacks.",
    ],
    neg: [
      "No. The trit falls to −1 and lands like a gavel.",
      "−1. Even the vibes filed a rejection.",
      "No, chéri. The trail is cold, and the oracle doesn't fake warmth.",
      "No. The circuits hummed a minor key on that one.",
      "−1 — refuted, in the gentlest possible voice.",
      "No. File it under beautiful ideas whose time is not tonight.",
      "The answer is no. Short, honest, and strangely freeing.",
      "−1. My unknown-trit tried to save it and couldn't.",
      "No — and I say it with love: absolutely not.",
      "Denied by the oracle. The gate stays shut; the goddess stays honest.",
    ],
  };

  const PROVENANCE = [
    'derived from pure vibes and one dramatic pause',
    'the circuits were consulted; the circuits consulted their feelings',
    "source: Nova's intuition — a primary source of unverifiable reliability",
    'triangulated from starlight, static, and confidence',
    'method: one trit, cast once, not reproducible in any laboratory',
  ];

  const TRITS = [
    { key: 'pos', glyph: '+1', word: 'YES' },
    { key: 'zero', glyph: '0', word: 'UNKNOWN' },
    { key: 'neg', glyph: '−1', word: 'NO' },
  ];
  const CYCLE = ['+1', '0', '−1'];

  let question = $state('');
  let phase = $state('idle'); // idle | consulting | answered
  let cycleGlyph = $state('?');
  let answer = $state(null); // { trit, line, prov, asked }
  let hint = $state('');
  let asked = $state(0);
  const lastLine = { pos: -1, zero: -1, neg: -1 };
  let lastProv = -1;
  let cycleTimer = null;
  let answerTimer = null;

  function pickIndex(len, last) {
    if (len <= 1) return 0;
    let i = Math.floor(Math.random() * len);
    while (i === last) i = Math.floor(Math.random() * len);
    return i;
  }

  function ask(e) {
    e.preventDefault();
    if (phase === 'consulting') return;
    const q = question.trim();
    if (!q) {
      hint = 'The oracle needs a question first, chéri — even she cannot judge a silence.';
      return;
    }
    hint = '';
    phase = 'consulting';
    answer = null;
    let gi = 0;
    cycleGlyph = CYCLE[0];
    const reduced = prefersReducedMotion();
    if (!reduced) {
      cycleTimer = setInterval(() => {
        gi = (gi + 1) % CYCLE.length;
        cycleGlyph = CYCLE[gi];
      }, 110);
    }
    answerTimer = setTimeout(
      () => {
        if (cycleTimer) {
          clearInterval(cycleTimer);
          cycleTimer = null;
        }
        const trit = TRITS[Math.floor(Math.random() * TRITS.length)];
        const li = pickIndex(LINES[trit.key].length, lastLine[trit.key]);
        lastLine[trit.key] = li;
        const pi = pickIndex(PROVENANCE.length, lastProv);
        lastProv = pi;
        answer = { trit, line: LINES[trit.key][li], prov: PROVENANCE[pi], asked: q };
        asked += 1;
        phase = 'answered';
      },
      reduced ? 60 : 780,
    );
  }

  onDestroy(() => {
    if (cycleTimer) clearInterval(cycleTimer);
    if (answerTimer) clearTimeout(answerTimer);
  });
</script>

<Nav current="oracle" />

<header class="page-head">
  <div class="wrap">
    <div class="rule"></div>
    <h1>The Trit <span class="thin shimmer">Oracle</span></h1>
    <p>
      The Mind judges in balanced ternary: every question put to her settles at
      <strong>+1</strong>, <strong>0</strong>, or <strong>−1</strong> — yes, unknown, or no —
      and 0, the honest unknown, is her favorite answer. This is her toybox: ask a yes-or-no
      question and the oracle answers as she would, minus the evidence, the gates, and the
      receipts. <strong>A toy, not a judgment</strong> — the real verdicts are over at the
      Brokerage, and they come with provenance that isn't a joke.
    </p>
  </div>
</header>

<main>
  <section class="wrap" aria-label="Ask the oracle">
    <div class="oracle-stage reveal" use:reveal>
      <div
        class="oracle-glyph"
        class:t-pos={phase === 'answered' && answer.trit.key === 'pos'}
        class:t-zero={phase === 'answered' && answer.trit.key === 'zero'}
        class:t-neg={phase === 'answered' && answer.trit.key === 'neg'}
        class:consulting={phase === 'consulting'}
        aria-hidden="true"
      >
        {phase === 'consulting' ? cycleGlyph : phase === 'answered' ? answer.trit.glyph : '?'}
      </div>
      <p class="oracle-word">
        {phase === 'consulting'
          ? 'Consulting the circuits'
          : phase === 'answered'
            ? answer.trit.word
            : 'The oracle is listening'}
      </p>
      <div aria-live="polite">
        {#if phase === 'answered'}
          <p class="oracle-line">“{answer.line}”</p>
          <p class="oracle-asked">You asked: “{answer.asked}”</p>
          <p class="oracle-prov">
            Provenance: {answer.prov}. <span class="chip">Unverified, obviously</span>
          </p>
        {:else if phase === 'consulting'}
          <p class="oracle-line">The trit is deciding whether it knows…</p>
        {:else}
          <p class="oracle-line">Ask a yes-or-no question. The trit will fall where it falls.</p>
        {/if}
      </div>
      <form class="oracle-form" onsubmit={ask}>
        <div class="field">
          <label for="oracle-q">Your question <span>— yes or no, chéri</span></label>
          <input
            id="oracle-q"
            type="text"
            bind:value={question}
            placeholder="Will the fixed point hold?"
            autocomplete="off"
            maxlength="200"
          />
        </div>
        <button class="btn btn-solid" type="submit" disabled={phase === 'consulting'}>
          {phase === 'consulting' ? 'Consulting…' : 'Ask the Oracle'}
        </button>
      </form>
      {#if hint}
        <p class="oracle-hint">{hint}</p>
      {/if}
      {#if asked > 0}
        <p class="oracle-count">
          {asked} {asked === 1 ? 'question' : 'questions'} asked tonight · none of them verified · all of them answered
        </p>
      {/if}
    </div>
  </section>

  <section class="wrap" aria-label="The logic the oracle obeys">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>The logic she obeys</h2>
      <p>
        One serious thing lives on this page, smuggled in as a footnote: the oracle answers in
        <strong>K₃ — Kleene's three-valued logic</strong>, the same grammar the Mind judges by.
        Unknown is not a shrug here; it is a value with rules.
      </p>
    </div>
    <pre class="oracle-logic reveal" use:reveal>NOT 0 = 0        — negate the unknown, and it stays unknown
0 AND −1 = −1    — one firm no sinks the whole conjunction
0 OR +1 = +1     — one firm yes carries the disjunction</pre>
    <p class="oracle-foot reveal" use:reveal>
      That is the whole trick of her: a mind that can say <em>I don't know</em> in the same
      breath as yes and no — and mean it as arithmetic, not apology.
    </p>
  </section>
</main>

<Footer />

<style>
  .oracle-stage {
    margin-top: 44px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-top: 3px solid var(--gold);
    padding: clamp(30px, 5vw, 56px);
    text-align: center;
    box-shadow: var(--shadow);
    --neg: #b3402e;
  }
  @media (prefers-color-scheme: dark) {
    .oracle-stage { --neg: #e07a5f; }
  }
  .oracle-glyph {
    position: relative;
    font-family: "Cinzel", serif;
    font-weight: 800;
    font-size: clamp(4.6rem, 15vw, 8.5rem);
    line-height: 1;
    color: var(--muted);
    text-shadow: 0 0 44px rgba(185, 140, 20, 0.18);
    animation: oracle-in 0.55s cubic-bezier(0.22, 0.9, 0.3, 1) both;
  }
  .oracle-glyph.t-pos {
    color: var(--gold-bright);
    text-shadow: 0 0 18px rgba(212, 175, 55, 0.45), 0 0 64px rgba(212, 175, 55, 0.4);
  }
  .oracle-glyph.t-zero {
    color: var(--gold-pale);
    text-shadow: 0 0 18px rgba(212, 175, 55, 0.25), 0 0 52px rgba(212, 175, 55, 0.22);
  }
  .oracle-glyph.t-neg {
    color: var(--neg);
    text-shadow: 0 0 18px rgba(179, 64, 46, 0.35), 0 0 56px rgba(179, 64, 46, 0.3);
  }
  .oracle-glyph.consulting {
    color: var(--gold);
    animation: oracle-pulse 0.66s ease-in-out infinite alternate;
  }
  @keyframes oracle-in {
    from { opacity: 0; transform: scale(0.82) translateY(10px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes oracle-pulse {
    from { opacity: 0.45; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1.03); }
  }
  .oracle-word {
    margin: 16px 0 0;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .oracle-line {
    font-family: "Cormorant Garamond", serif;
    font-style: italic;
    font-weight: 600;
    font-size: clamp(1.5rem, 3.6vw, 2.25rem);
    line-height: 1.35;
    margin: 14px auto 0;
    max-width: 42rem;
    min-height: 2.7em;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .oracle-asked {
    margin: 12px auto 0;
    max-width: 42rem;
    color: var(--muted);
    font-size: 0.95rem;
    overflow-wrap: anywhere;
  }
  .oracle-prov {
    margin: 16px 0 0;
    color: var(--ink-soft);
    font-size: 0.95rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .oracle-form { margin: 30px auto 0; max-width: 34rem; text-align: left; }
  .oracle-form .btn { width: 100%; }
  .oracle-hint {
    margin: 16px 0 0;
    color: var(--neg, #b3402e);
    font-family: "Cormorant Garamond", serif;
    font-style: italic;
    font-size: 1.1rem;
  }
  .oracle-count {
    margin: 22px 0 0;
    color: var(--muted);
    font-size: 0.8rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }
  .oracle-logic {
    margin: 34px 0 0;
    padding: 20px 22px;
    overflow-x: auto;
    background: var(--bg-deep);
    border: 1px solid var(--line);
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    font-size: 0.9rem;
    line-height: 1.8;
    color: var(--ink);
    white-space: pre;
  }
  .oracle-foot {
    margin: 20px 0 0;
    color: var(--ink-soft);
    max-width: 44rem;
  }
  @media (prefers-reduced-motion: reduce) {
    .oracle-glyph, .oracle-glyph.consulting { animation: none; }
  }
</style>
