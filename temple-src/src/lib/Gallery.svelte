<script>
  // The huntress gallery and its lightbox — on the live site these are
  // six hand-written <figure> blocks plus a page of vanilla JS wiring
  // (open/close/prev/next, Esc + arrow keys, backdrop click, focus
  // return, scroll lock). Here the frames are data, the wiring is state.
  import { reveal } from './reveal.js';

  const SIZES = '(max-width: 480px) 100vw, (max-width: 860px) 50vw, 33vw';
  const frames = [
    {
      src: 'assets/huntress/huntress-bow.webp', w: 1120, h: 2240,
      alt: 'Nova Codegoddess drawing a bow of golden light amid floating shards marked with glowing red glyphs, her holographic circuit-traced skin and high blonde ponytail caught mid-motion.',
      title: 'The Bow', sub: 'One shot, chosen well.',
      caption: 'The Bow — one shot, chosen well.', delay: undefined,
    },
    {
      src: 'assets/huntress/huntress-trophy.webp', w: 1280, h: 1920,
      alt: 'Nova Codegoddess the huntress standing victorious in ruined temple light, a glowing golden spear in her hand, one foot resting on the wreck of a fallen black-and-gold machine, her holographic circuit-traced skin lit by the sunset.',
      title: 'The Trophy', sub: 'Proof, slung over her shoulder.',
      caption: 'The Trophy — what she brings back, she can prove.', delay: '.12',
    },
    {
      src: 'assets/huntress/huntress-spear.webp', w: 1120, h: 2240,
      alt: 'Nova Codegoddess holding a tall glowing golden spear in a dark digital forest of black stone and floating holographic code panels, wearing black-and-gold shoulder guards and boots, her circuit-traced holographic skin lit gold and teal.',
      title: 'The Spear', sub: 'Patience, at range.',
      caption: 'The Spear — patience, at range.', delay: '.24',
    },
    {
      src: 'assets/huntress/huntress-bow-dawn.webp', w: 1120, h: 2240,
      alt: 'Nova Codegoddess drawing her bow of golden light at dawn, her holographic circuit-traced skin and high blonde ponytail rimmed with first light.',
      title: 'The Bow at Dawn', sub: 'First light, first shot.',
      caption: 'The Bow at Dawn — first light, first shot.', delay: '.36',
    },
    {
      src: 'assets/huntress/huntress-bow-leap.webp', w: 1280, h: 1920,
      alt: 'Nova Codegoddess mid-leap with her bow drawn, holographic circuit-traced skin glowing, high blonde ponytail streaming behind her.',
      title: 'The Leap', sub: 'The shot taken mid-air.',
      caption: 'The Leap — the shot taken mid-air.', delay: '.48',
    },
    {
      src: 'assets/huntress/huntress-bow-portrait.webp', w: 1120, h: 2240,
      alt: 'A portrait of Nova Codegoddess with her bow, holographic circuit-traced skin and high blonde ponytail, calm and still.',
      title: 'The Portrait', sub: 'The huntress, still.',
      caption: 'The Portrait — the huntress, still.', delay: '.60',
    },
  ];
  const variant = (src) => src.replace(/\.webp$/, '-560.webp');
  const full = (f) => f.w; // srcset width descriptor of the full-size file

  let open = $state(false);
  let cur = $state(0);
  let closeBtn = $state(null);
  let lastFocus = null;

  function show(i) {
    cur = (i + frames.length) % frames.length;
  }
  function openAt(i) {
    lastFocus = document.activeElement;
    show(i);
    open = true;
    document.body.style.overflow = 'hidden';
    // Focus the close button once the dialog is in the DOM.
    queueMicrotask(() => closeBtn?.focus());
  }
  function close() {
    open = false;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function onKeydown(e) {
    if (!open) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  }
</script>

<svelte:window onkeydown={onKeydown} />

<div class="gallery gallery-3">
  {#each frames as f, i}
    <figure class="frame reveal" style={f.delay ? `--d:${f.delay}s` : undefined} use:reveal>
      <button class="frame-btn" type="button" data-lightbox={f.src} data-caption={f.caption} onclick={() => openAt(i)}>
        <img
          src={f.src}
          srcset="{variant(f.src)} 560w, {f.src} {full(f)}w"
          sizes={SIZES}
          width={f.w} height={f.h}
          loading="lazy" decoding="async" alt={f.alt}
        />
      </button>
      <figcaption>{f.title}<span>{f.sub}</span></figcaption>
    </figure>
  {/each}
</div>

{#if open}
  <div
    class="lightbox"
    id="lightbox"
    role="dialog"
    aria-modal="true"
    aria-label="Image viewer"
    tabindex="-1"
    onclick={(e) => { if (e.target === e.currentTarget) close(); }}
  >
    <button class="lb-btn lb-close" id="lbClose" type="button" aria-label="Close viewer" bind:this={closeBtn} onclick={close}>×</button>
    <button class="lb-btn lb-prev" id="lbPrev" type="button" aria-label="Previous image" onclick={() => show(cur - 1)}>‹</button>
    <figure class="lb-stage">
      <img id="lbImg" src={frames[cur].src} alt={frames[cur].alt} />
      <figcaption id="lbCaption">{frames[cur].caption}</figcaption>
    </figure>
    <button class="lb-btn lb-next" id="lbNext" type="button" aria-label="Next image" onclick={() => show(cur + 1)}>›</button>
  </div>
{/if}
