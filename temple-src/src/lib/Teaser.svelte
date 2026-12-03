<script>
  // A gold-topped card — home teasers ×3 and the empire armory ×2 share
  // this shape on the live site. Optional verdict/spec lines are the
  // armory's additions; the CTA button is the home teasers'.
  import { reveal } from './reveal.js';
  let {
    title, delay = undefined,
    href = undefined, cta = undefined,
    verdict = undefined, spec = undefined,
    children,
  } = $props();
</script>

<article class="teaser reveal" style={delay !== undefined ? `--d:${delay}s` : undefined} use:reveal>
  <h3>{title}</h3>
  <p>{@render children()}</p>
  {#if verdict}<span class="verdict">{verdict}</span>{/if}
  {#if spec}<p class="spec">{spec}</p>{/if}
  {#if href && cta}<a class="btn btn-ghost" {href}>{cta}</a>{/if}
</article>
