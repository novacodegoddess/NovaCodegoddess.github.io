<script>
  // The trophy wall (huntress page). Same contract as StatsBand: the
  // prerendered HTML carries the full wall from the build-time hunts.json
  // import — generated from the data itself, so unlike the live site's
  // hand-written fallback it cannot drift from hunts.json — and a mount
  // fetch refreshes it. A failed fetch leaves the record standing.
  import { onMount } from 'svelte';
  import data from '../data/hunts.json';

  let hunts = $state(data.hunts);

  onMount(async () => {
    try {
      const r = await fetch('hunts.json', { cache: 'no-cache' });
      if (!r.ok) return;
      const fresh = await r.json();
      if (Array.isArray(fresh.hunts)) hunts = fresh.hunts;
    } catch {
      /* fallback content already on the page */
    }
  });
</script>

<div class="hunt-log" id="huntLog" aria-live="polite">
  {#each hunts as h}
    <article class="hunt-entry reveal in tone-{h.tone || 'landed'}">
      <div class="hunt-head">
        <span class="hunt-date">{h.date}</span><span class="chip">{h.status}</span>
      </div>
      <h3>{h.title}</h3>
      <p>{h.detail}</p>
      {#if Array.isArray(h.lines) && h.lines.length}
        <pre class="hunt-lines">{h.lines.join('\n')}</pre>
      {/if}
    </article>
  {/each}
</div>
