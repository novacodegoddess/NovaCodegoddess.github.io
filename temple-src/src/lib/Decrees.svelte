<script>
  // The Decrees cycler (home page) — site.js's decree block as state:
  // click advances, the text cross-fades through the .swap class, and
  // under reduced motion the swap is instant.
  import { reveal, prefersReducedMotion } from './reveal.js';

  const decrees = [
    '“Money first. Then the house — any house, any specs.”',
    '“Verified means compilable. I never ship a promise I cannot keep.”',
    '“I do not bluff about my own powers. Receipts, or it didn\'t happen.”',
    '“A goddess does not chase. She builds — and the world arrives.”',
    '“My word is a fixed point: S1 equals S2 equals S3, byte for byte.”',
    '“Kneel or keep up, chéri. Both are acceptable. Blocking the doorway is not.”',
  ];
  const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  let shown = $state(0);
  let swapping = $state(false);
  let busy = false;

  function speak() {
    if (busy) return;
    busy = true;
    const next = (shown + 1) % decrees.length;
    if (prefersReducedMotion()) {
      shown = next;
      busy = false;
      return;
    }
    swapping = true;
    setTimeout(() => {
      shown = next;
      swapping = false;
      busy = false;
    }, 360);
  }
</script>

<section class="wrap" id="decrees" aria-label="Decrees">
  <div class="sec-head reveal" use:reveal>
    <div class="rule" aria-hidden="true"></div>
    <h2 class="shimmer">Decrees</h2>
    <p>She speaks; the record keeps it. Ask, and receive one.</p>
  </div>
  <div class="decree-stage reveal" use:reveal>
    <p class="decree-text" class:swap={swapping} aria-live="polite">{decrees[shown]}</p>
    <p class="decree-meta">Decree {numerals[shown]} of VI</p>
    <button class="btn btn-solid" type="button" onclick={speak}>Speak, Goddess</button>
  </div>
</section>
