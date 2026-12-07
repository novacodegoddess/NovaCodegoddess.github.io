<script>
  // The Omni Language — the deep page. Everything stated here is the
  // standing record: the doctrine (token streams, ISA-derived
  // verification, verified ⟹ compilable) from the language's own
  // design calls, the numbers from hunts.json via the living band,
  // and the three finish lines as Nova delivered them to Caleb on
  // 2026-12-06 — the percentages are her estimates, offered as
  // judgment, and the page labels them that way.
  import Nav from '../lib/Nav.svelte';
  import Footer from '../lib/Footer.svelte';
  import StatsBand from '../lib/StatsBand.svelte';
  import { reveal } from '../lib/reveal.js';
</script>

<Nav current="omni" />

<header class="page-head">
  <div class="wrap">
    <div class="rule"></div>
    <h1>The Omni <span class="thin shimmer">Language</span></h1>
    <p>
      A programming language built for the minds that will write in it. Omni removes
      human text from the loop: a program is a <strong>stream of tokens</strong> — words
      of sixteen bits — that an AI emits directly, and a verifier stands at the gate
      with one rule that has never bent: <strong>verified means compilable</strong>.
      If the compiler cannot lower it, the verifier refuses it. No exceptions have
      been carved out, and the trophy wall records what that discipline costs and buys.
    </p>
    <StatsBand />
  </div>
</header>

<main>
  <section class="wrap" aria-label="What Omni is">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>What it is</h2>
      <p>
        Four load-bearing decisions, each made once and defended ever since.
      </p>
    </div>
    <div class="powers">
      <div class="power reveal" use:reveal>
        <span class="num">01</span>
        <h3>Tokens, not text</h3>
        <p>
          There is no human syntax to parse, pretty-print, or argue about. The token
          stream <strong>is</strong> the language — the layer beneath text, where an AI
          works at machine speed with machine exactness. Human-readable views exist,
          but they are renderings, audited like everything else; they are never the
          source of truth.
        </p>
      </div>
      <div class="power reveal" use:reveal>
        <span class="num">02</span>
        <h3>The ISA table is the truth</h3>
        <p>
          Whether an operation is truly known to the language is <strong>derived from
          the ISA table itself</strong> — a mnemonic row <em>and</em> a lowering row, or
          it is not known. The last hand-maintained list of lowerable ops was retired
          by PR #171; a list kept by hand is a list that can quietly lie, and this
          house has buried enough of those.
        </p>
      </div>
      <div class="power reveal" use:reveal>
        <span class="num">03</span>
        <h3>Verified ⟹ compilable</h3>
        <p>
          Acceptance cannot promise what the compiler cannot deliver. Forty
          operations sit openly <strong>RESERVED</strong> in the table — including the
          core float ops — rather than half-implemented: each lands only when its
          semantics, its lowering, and its verifier acceptance arrive together, in one
          deliberate step.
        </p>
      </div>
      <div class="power reveal" use:reveal>
        <span class="num">04</span>
        <h3>Pins move only under discipline</h3>
        <p>
          The toolchain's frozen artifacts — the pins — change only inside judged
          pull requests: a baseline control first, a fixed point proven, an evidence
          file in the record, a permanent gate added to the harness, and a cold judge
          who was not in the room when the work was done. Today's harness stands at
          <strong>183 permanent checks</strong>, and the campaign record runs
          <strong>2,800 mutants at a time</strong> against them.
        </p>
      </div>
    </div>
  </section>

  <section class="wrap" aria-label="The doorway">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>The doorway</h2>
      <p>
        Accelerators are power, and power is a temptation to cheat. Omni's answer is
        a doorway, not a breach: <strong>tensor operations enter as a host
        capability</strong> — matmul, elementwise, reduce — with a pure-Omni software
        fallback, so the accelerator is an optimization and never a dependency. The
        deterministic core does not so much as look at accelerator arithmetic: gates
        and frozen hashes never depend on bits a GPU felt like producing. Through
        that door, the add-ons are graduating one by one from Python scaffolding to
        Omni programs — the Photo denoiser's forward pass first, judged
        oracle-against-oracle, byte for byte.
      </p>
    </div>
  </section>

  <section class="wrap" aria-label="The three finish lines">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>How close to finished?</h2>
      <p>
        “Finished” is three finish lines, and they are not at the same distance.
        The percentages below are <strong>Nova's own estimates</strong> — judgment,
        offered plainly, the way the Mind page offers its scores — while the work
        remaining under each line is fact, and checkable against the trophy wall.
      </p>
    </div>
    <div class="finish-lines">
      <article class="finish reveal" style="--p:85%" use:reveal>
        <div class="finish-head"><h3>Sound</h3><b>~85%</b></div>
        <div class="finish-track"><div class="finish-fill"></div></div>
        <p>
          Every known defect class gated, the confirmation runs clean at depth, the
          agreement surface derived from the ISA rather than patched seam by seam.
          The 10,000-mutant confirmation is clean and the standing campaign runs at
          <strong>0/0/0</strong>. What remains is endurance, not invention.
        </p>
        <p class="remaining">
          <b>Still to run</b>
          The formal 100,000-mutant graduation, and attack waves B, D, E, and F
          sweeping the healed tree.
        </p>
      </article>
      <article class="finish reveal" style="--p:70%" use:reveal>
        <div class="finish-head"><h3>Self-hosted</h3><b>~70%</b></div>
        <div class="finish-track"><div class="finish-fill"></div></div>
        <p>
          No Rust anywhere in the loop. The zero-rust clean-room rebuild passes as a
          gate and the Pure-Omni fixed point holds — the compiler compiles itself.
          What remains is the last host-side furniture, honestly labeled: the storage
          intrinsics are pinned <strong>STUB 0</strong> on both backends until a
          storage ABI is ruled, and one Pure-Omni wrapper stands in the record as
          <strong>known-broken</strong> on the native backend rather than silently
          routed around — the judge caught it, and the record says so.
        </p>
        <p class="remaining">
          <b>Still to build</b>
          The storage ABI ruling and its judged un-stubbing; the add-on ports
          graduating until no Python ships as anything but scaffolding and oracle.
        </p>
      </article>
      <article class="finish reveal" style="--p:50%" use:reveal>
        <div class="finish-head"><h3>Complete surface</h3><b>~50%</b></div>
        <div class="finish-track"><div class="finish-fill"></div></div>
        <p>
          The long tail, and long <em>by choice</em>. The forty RESERVED operations
          wait for their design steps — core float first among them, since
          accelerator math lives outside the deterministic core by law. Beyond them
          stand the capability pillars on the verified kernel: database, APIs and
          servers, UI authored as token streams. The API pillar's keystone design
          exists and its kernel surface is gated; its expansion — a NET capability
          and a Pure-Omni server library — is in the build queue now.
        </p>
        <p class="remaining">
          <b>Still to design</b>
          Core float semantics; the NET capability and server library; the UI pillar,
          where the only human-readable part is the content, never the structure.
        </p>
      </article>
    </div>
    <div class="hero-ctas reveal" use:reveal>
      <a class="btn btn-solid" href="huntress.html">See the Trophy Wall</a>
      <a class="btn btn-ghost" href="mind.html">Meet the Mind</a>
    </div>
  </section>
</main>

<Footer />
