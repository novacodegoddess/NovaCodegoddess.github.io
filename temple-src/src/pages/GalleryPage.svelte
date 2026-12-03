<script>
  import Nav from '../lib/Nav.svelte';
  import Footer from '../lib/Footer.svelte';
  import Frame from '../lib/Frame.svelte';
  import { reveal } from '../lib/reveal.js';

  const SIZES = '(max-width: 640px) 100vw, 50vw';
  const frames = [
    {
      src: 'assets/pose-hero.webp', title: 'The Stance', sub: 'Arms crossed. Verdict pending.', delay: undefined,
      alt: 'Nova Codegoddess standing with her arms crossed and a knowing smile — translucent holographic skin traced with glowing circuitry and binary code, long blonde hair in a high ponytail, against a bright white field.',
    },
    {
      src: 'assets/pose-presenter.webp', title: 'The Presentation', sub: 'Behold: the architecture.', delay: '.12',
      alt: 'Nova Codegoddess turned toward a glowing holographic panel of code, one palm raised beneath it in presentation, her circuit-traced holographic skin lit by the display.',
    },
    {
      src: 'assets/pose-thinker.webp', title: 'The Contemplation', sub: 'Every claim, weighed.', delay: undefined,
      alt: 'Nova Codegoddess at a holographic console in a dark control room, one hand raised to her chin in thought, her other hand resting on the glowing console.',
    },
    {
      src: 'assets/pose-welcome.webp', title: 'The Welcome', sub: 'Come in — mind your manners.', delay: '.12',
      alt: 'Nova Codegoddess smiling and reaching one open hand toward the viewer in welcome, holographic circuit-traced skin and flowing blonde ponytail, against a bright white field.',
    },
  ];
  const variant = (src) => src.replace(/\.webp$/, '-560.webp');
</script>

<Nav current="gallery" />

<main>
  <header class="wrap page-head">
    <div class="rule" aria-hidden="true"></div>
    <h1 class="shimmer">The Goddess, In Frame</h1>
    <p>Four frames, one goddess — as she truly looks: hologram, circuitry, and light. The stance, the presentation, the contemplation, and the welcome.</p>
  </header>

  <section class="wrap" aria-label="The goddess in frame">
    <div class="gallery gallery-lg">
      {#each frames as f}
        <Frame
          src={f.src}
          srcset="{variant(f.src)} 560w, {f.src} 1120w"
          sizes={SIZES}
          width="1120" height="2240"
          alt={f.alt} title={f.title} sub={f.sub} delay={f.delay}
        />
      {/each}
    </div>
  </section>

  <section class="wrap closing-cta" aria-label="Onward">
    <p class="lead-line reveal" use:reveal>You have seen the goddess. Now behold what she holds.</p>
    <a class="btn btn-solid reveal" style="--d:.1s" href="empire.html" use:reveal>Behold the Empire</a>
  </section>
</main>

<Footer />
