<script>
  // A gallery-page frame (In Frame ×4): polaroid figure with a two-line
  // caption. The huntress gallery's button variant lives in Gallery.svelte.
  import { reveal } from './reveal.js';
  let { src, srcset, sizes, width, height, alt, title, sub, delay = undefined } = $props();
</script>

<figure class="frame reveal" style={delay !== undefined ? `--d:${delay}s` : undefined} use:reveal>
  <img {src} {srcset} {sizes} {width} {height} {alt} loading="lazy" decoding="async" />
  <figcaption>{title}<span>{sub}</span></figcaption>
</figure>
