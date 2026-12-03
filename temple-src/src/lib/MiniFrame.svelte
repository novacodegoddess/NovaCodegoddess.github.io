<script>
  // Polaroid-style editorial frame (empire thinker + presenter).
  import { reveal } from './reveal.js';
  let { src, srcset, sizes, width, height, alt, title, sub, delay = undefined } = $props();
</script>

<figure class="mini-frame reveal" style={delay !== undefined ? `--d:${delay}s` : undefined} use:reveal>
  <img {src} {srcset} {sizes} {width} {height} {alt} loading="lazy" decoding="async" />
  <figcaption>{title}<span>{sub}</span></figcaption>
</figure>
