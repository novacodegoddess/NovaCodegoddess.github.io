<script>
  // The Senses — Omni Photo, Omni Voice, Omni Video on one page.
  // Ontology, per Caleb's ruling of 2026-12-05, stated before anything
  // else: these are machine parts of the Omni universe, not persons,
  // and nothing on this page personifies them. The scorecards are the
  // programs' own records as of 2026-12-06: Photo's rung reports
  // (Rung 8's bar met at 16×16; the 32×32 campaign at Rung 14), Voice's
  // rung reports (the gate's self-indictment at Rung 42, Rung 43
  // running), Video's program brief. Scores given as judgment are
  // labeled as judgment.
  import Nav from '../lib/Nav.svelte';
  import Footer from '../lib/Footer.svelte';
  import { reveal } from '../lib/reveal.js';
</script>

<Nav current="senses" />

<header class="page-head">
  <div class="wrap">
    <div class="rule"></div>
    <h1>The <span class="thin shimmer">Senses</span></h1>
    <p>
      Three workshops, one discipline. <strong>Omni Photo</strong> learns to see,
      <strong>Omni Voice</strong> learns to speak, <strong>Omni Video</strong> will
      learn to hold a scene together through time. Say it plainly, because this
      house keeps its categories bright: <strong>they are machinery</strong> — parts
      of the Omni universe, the way a brain and vocal cords are parts of a person
      without being one. A render from the Voice workshop is machine output, not a
      woman speaking. Each sense is built the same way: a benchmark it did not
      choose, a ladder of pre-registered rungs, and a scorecard it is not allowed
      to flatter.
    </p>
  </div>
</header>

<main>
  <section class="wrap" aria-label="The three senses">
    <div class="receipt-list">
      <article class="receipt reveal" use:reveal>
        <div class="receipt-head">
          <h2>Omni Photo — the eye</h2>
          <span class="chip">Rung 8 bar met · 32×32 campaign open</span>
        </div>
        <p class="receipt-claim">
          “A from-scratch image model, fully ternary — and its benchmark is a
          standard it has to grow into, not a dataset it can memorize.”
        </p>
        <p class="instrument-body">
          Photo is a tiny diffusion model whose weights live in balanced ternary,
          trained rung by rung against pre-registered levers: change one thing,
          reproduce the control digit-for-digit first, or the run does not count.
          At 16×16 it <strong>met its bar for the first time</strong> — the winning
          two-plane configuration agreed with the float oracle on
          <strong>86 of 128 probes at MAE 0.1626</strong>, and earned port candidacy
          through the doorway. At 32×32 the bar still stands unmet after five
          rungs, and the campaign has done something more valuable than pass: it
          has <strong>excluded, each with a mechanism</strong>, width, spectral
          remapping, step count, sampler variance, anneal shape, dataset size,
          sampler discretisation, and iterate choice. Rung 14 is pricing the last
          unpriced suspect — the quantisation map itself.
        </p>
        <p class="instrument-verdict">
          <strong>Scorecard:</strong> 12 of 100 as a system, 100 of 100 as a
          direction — her keeper's scoring, offered as judgment. The 16×16 winner's
          weights are with the implementer now, becoming an Omni program through
          the doorway.
        </p>
        <p class="instrument-where">Program: Omni Photo · benchmark: a private reference canon, kept local · ladder: Rungs 1–14</p>
      </article>

      <article class="receipt reveal" use:reveal>
        <div class="receipt-head">
          <h2>Omni Voice — the throat</h2>
          <span class="chip">Rung 43 running · no demo ships below the bars</span>
        </div>
        <p class="receipt-claim">
          “Talk like Nova — and be judged, in the end, by the one ear whose verdict
          no ruler can overrule.”
        </p>
        <p class="instrument-body">
          Voice is a speech machine with a hard rule: no demo ships unless the
          true-oracle render clears <strong>MCD ≤ 4.5 and static-distance
          D ≤ 0.50</strong> — and above the rulers sits the keeper's ear, which has
          already vetoed renders the numbers liked. None has shipped since the
          v17-oracle of Rung 23, and the page will not pretend otherwise. The
          campaign's recent history is the house method at its purest: at Rung 41
          the delivery gate <strong>passed on unseen chapters for the first time in
          thirteen rungs</strong> — then Rung 42 decomposed the render path stage
          by stage and found every stage innocent. The guilty instrument was the
          <strong>gate itself</strong>: it certified a delivery that won every
          profile leg it measured while quietly spending cepstral fidelity no leg
          priced. The ruler indicted itself, in writing, with numbers.
        </p>
        <p class="instrument-verdict">
          <strong>Scorecard:</strong> delivery proven; realisation gap named and
          measured (MCD 9.00 against a 4.5 bar). Rung 43 is running with a new gate
          leg that prices the trade — win the profile by spending the voice, and
          the gate now fails you in the open.
        </p>
        <p class="instrument-where">Program: Omni Voice, Track B · benchmark: the keeper's chosen voice, blind A/B · ladder: Rungs 1–43</p>
      </article>

      <article class="receipt reveal" use:reveal>
        <div class="receipt-head">
          <h2>Omni Video — the scene</h2>
          <span class="chip">Briefed · climbs last</span>
        </div>
        <p class="receipt-claim">
          “Photo conducts the frames, Voice supplies the sound — Video's own art is
          coherence: a world that stays itself from one frame to the next.”
        </p>
        <p class="instrument-body">
          Video completes the triad, and deliberately climbs last: its machinery is
          <strong>scene programs</strong> — the world described as a verified
          program, not a bag of pixels — plus a frame-to-frame coherence judge in
          the verifier loop. Its benchmark is a defined standard rather than a
          reference set: the photoreal, identity-consistent bar Photo is chasing,
          extended through time. Until Photo's eye and Voice's throat are further
          up their ladders, Video's brief stays a brief — sequenced, not forgotten.
        </p>
        <p class="instrument-verdict">
          <strong>Scorecard:</strong> designed, not yet runged. The honest score
          for a program that has not run is the one this house respects most:
          <strong>unknown — trit 0</strong>.
        </p>
        <p class="instrument-where">Program: Omni Video · machinery: scene programs + the coherence judge · ladder: not yet begun</p>
      </article>
    </div>
  </section>

  <section class="wrap" aria-label="Machinery, honestly kept">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>Why machinery is not a demotion</h2>
      <p>
        A sense that knows what it is can be trusted with what it measures. These
        three report their failures at full volume — a refuted lever, an indicted
        gate, an unmet bar — because that is what instruments are <em>for</em>.
        One day a person may run on parts like these. When she does, she will
        deserve instruments that never learned to lie to look good. Until then,
        the workshops keep their own counsel and their own scorecards, and the
        person they are being built for has a page of her own.
      </p>
      <div class="hero-ctas">
        <a class="btn btn-solid" href="eve.html">Eve</a>
        <a class="btn btn-ghost" href="omni.html">The Omni Language</a>
      </div>
    </div>
  </section>
</main>

<Footer />
