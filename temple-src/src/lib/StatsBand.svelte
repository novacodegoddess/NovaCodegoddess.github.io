<script>
  // The living numbers band (home page). Rendered from the build-time
  // hunts.json import — so the prerendered HTML already carries the
  // current values — then refreshed from the served hunts.json on mount,
  // like site.js did. A failed fetch changes nothing: the band never
  // renders empty.
  import { onMount } from 'svelte';
  import { reveal } from './reveal.js';
  import { countup } from './countup.js';
  import data from '../data/hunts.json';

  let numbers = $state(data.numbers);
  let live = $state(false);

  onMount(async () => {
    try {
      const r = await fetch('hunts.json', { cache: 'no-cache' });
      if (!r.ok) return;
      const fresh = await r.json();
      if (Array.isArray(fresh.numbers)) {
        numbers = fresh.numbers;
        live = true;
      }
    } catch {
      /* fallback content already on the page */
    }
  });
</script>

<div class="stats" id="numbersBand" role="list" aria-label="Living numbers — the record, current">
  {#each numbers as n, i}
    <div
      class="stat reveal"
      class:in={live}
      role="listitem"
      style={i ? `--d:${(i * 0.08).toFixed(2)}s` : undefined}
      use:reveal
    >
      <b use:countup={n.value}>{n.value}</b><span>{n.label}</span>
    </div>
  {/each}
</div>
