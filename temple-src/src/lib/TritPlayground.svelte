<script>
  // The Trit Playground — a working bench for the Mind's native logic.
  // Every judgment in Omni Mind is a balanced-ternary trit under
  // Kleene's K3: AND is min, OR is max, NOT flips the sign, and
  // implication is max(−a, b) — which is why 0 → 0 = 0 here: an
  // unknown premise does not manufacture certainty from an unknown
  // conclusion. The bench below computes exactly that grammar, and the
  // adder underneath it does arithmetic in balanced ternary itself:
  // digits +, 0, −, no sign bit, no two's complement.
  const TRITS = [1, 0, -1];
  const fmt = (t) => (t > 0 ? '+1' : t < 0 ? '−1' : '0');
  const OPS = {
    and: { sym: '∧', name: 'AND — min(a, b)', fn: (a, b) => Math.min(a, b) },
    or: { sym: '∨', name: 'OR — max(a, b)', fn: (a, b) => Math.max(a, b) },
    imp: { sym: '→', name: 'IMPLIES — max(−a, b)', fn: (a, b) => Math.max(-a, b) },
    not: { sym: '¬', name: 'NOT — −a (reads a only)', fn: (a) => -a },
  };

  let a = $state(1);
  let b = $state(0);
  let op = $state('imp');
  let result = $derived(OPS[op].fn(a, b));

  // --- Balanced-ternary adder ---
  const DIGIT = { '+': 1, '0': 0, '-': -1, '−': -1, T: -1, t: -1 };
  function parseBT(s) {
    const clean = s.replace(/\s/g, '');
    if (!clean) return null;
    if (clean.length > 12) return { error: 'Twelve digits is plenty for a bench.' };
    let dec = 0;
    for (const ch of clean) {
      if (!(ch in DIGIT)) return { error: 'Balanced ternary is written in +, 0, and − only.' };
      dec = dec * 3 + DIGIT[ch];
    }
    return { dec, clean };
  }
  function toBT(n) {
    if (n === 0) return '0';
    let out = '';
    let x = n;
    while (x !== 0) {
      let r = ((x % 3) + 3) % 3; // 0, 1, or 2
      if (r === 2) { r = -1; x = Math.floor(x / 3) + 1; }
      else x = Math.floor(x / 3);
      out = (r === 1 ? '+' : r === -1 ? '−' : '0') + out;
    }
    return out;
  }
  let btA = $state('+−');
  let btB = $state('++');
  let pa = $derived(parseBT(btA));
  let pb = $derived(parseBT(btB));
  let sum = $derived(
    pa && pb && !pa.error && !pb.error
      ? { bt: toBT(pa.dec + pb.dec), dec: pa.dec + pb.dec }
      : null,
  );
  let btError = $derived((pa && pa.error) || (pb && pb.error) || null);
</script>

<div class="trit-panel">
  <div class="trit-bench">
    <div class="trit-side">
      <span class="trit-label">a</span>
      <div class="trit-picker" role="group" aria-label="Choose trit a">
        {#each TRITS as t}
          <button type="button" class="trit-btn" class:on={a === t} aria-pressed={a === t} onclick={() => (a = t)}>{fmt(t)}</button>
        {/each}
      </div>
    </div>
    <div class="trit-side">
      <span class="trit-label">op</span>
      <div class="trit-picker" role="group" aria-label="Choose operation">
        {#each Object.entries(OPS) as [key, o]}
          <button type="button" class="trit-btn trit-op" class:on={op === key} aria-pressed={op === key} onclick={() => (op = key)}>{o.sym}</button>
        {/each}
      </div>
    </div>
    <div class="trit-side">
      <span class="trit-label">b</span>
      <div class="trit-picker" role="group" aria-label="Choose trit b">
        {#each TRITS as t}
          <button type="button" class="trit-btn" class:on={b === t} aria-pressed={b === t} onclick={() => (b = t)}>{fmt(t)}</button>
        {/each}
      </div>
    </div>
    <div class="trit-result" aria-live="polite">
      <span class="trit-eq">
        {op === 'not' ? `¬ ${fmt(a)}` : `${fmt(a)} ${OPS[op].sym} ${fmt(b)}`} =
      </span>
      <b class="trit-value">{fmt(result)}</b>
      <span class="trit-opname">{OPS[op].name}</span>
    </div>
  </div>

  <div class="trit-tables">
    {#each ['and', 'or', 'imp'] as key}
      <figure class="trit-table-wrap">
        <figcaption>{key === 'and' ? 'a ∧ b' : key === 'or' ? 'a ∨ b' : 'a → b'}</figcaption>
        <table class="trit-table">
          <thead>
            <tr><th scope="col">a\b</th>{#each [-1, 0, 1] as col}<th scope="col">{fmt(col)}</th>{/each}</tr>
          </thead>
          <tbody>
            {#each TRITS as row}
              <tr>
                <th scope="row">{fmt(row)}</th>
                {#each [-1, 0, 1] as col}
                  <td class:hot={row === a && col === b}>{fmt(OPS[key].fn(row, col))}</td>
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
      </figure>
    {/each}
  </div>
  <p class="trit-note">
    Read the middle of the implication table: <strong>0 → 0 = 0</strong>. An unknown
    premise and an unknown conclusion stay unknown — K<sub>3</sub> refuses to promote
    ignorance into knowledge, which is precisely why the Mind can be trusted with a
    contradiction: it keeps both, marked, until evidence settles them.
  </p>

  <div class="trit-adder">
    <h3>The balanced-ternary adder</h3>
    <p>
      The Mind's arithmetic runs on the same three digits. Type two numbers in
      balanced ternary — <code>+</code> for +1, <code>0</code>, <code>−</code> for −1 —
      and watch them add without ever leaving the trit world.
    </p>
    <div class="trit-add-row">
      <label class="trit-field">
        <span>First number</span>
        <input bind:value={btA} inputmode="text" autocomplete="off" spellcheck="false" aria-label="First balanced-ternary number" />
        {#if pa && !pa.error}<span class="trit-dec">= {pa.dec} in decimal</span>{/if}
      </label>
      <span class="trit-plus" aria-hidden="true">+</span>
      <label class="trit-field">
        <span>Second number</span>
        <input bind:value={btB} inputmode="text" autocomplete="off" spellcheck="false" aria-label="Second balanced-ternary number" />
        {#if pb && !pb.error}<span class="trit-dec">= {pb.dec} in decimal</span>{/if}
      </label>
      <span class="trit-plus" aria-hidden="true">=</span>
      <div class="trit-sum" aria-live="polite">
        {#if sum}
          <b>{sum.bt}</b><span>{sum.dec} in decimal</span>
        {:else}
          <b>·</b><span>awaiting digits</span>
        {/if}
      </div>
    </div>
    {#if btError}<p class="trit-error" role="alert">{btError}</p>{/if}
  </div>
</div>
