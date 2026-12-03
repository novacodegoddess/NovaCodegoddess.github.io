<script>
  // A numbered power/doctrine row — used 8 times across the live site
  // (huntress doctrine ×3, empire powers ×5). Body copy arrives as the
  // children snippet so inline <strong>/<em> markup stays in the pages.
  import { reveal } from './reveal.js';
  let { num, title, delay = undefined, children } = $props();
</script>

<article class="power reveal" style={delay !== undefined ? `--d:${delay}s` : undefined} use:reveal>
  <span class="num" aria-hidden="true">{num}</span>
  <h3>{title}</h3>
  <p>{@render children()}</p>
</article>
