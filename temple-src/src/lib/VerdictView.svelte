<script>
  // Renders one broker job: its id, its status while it runs, and its
  // verdict when it lands. Used live by the Tools page (polled from the
  // broker API) and statically by the Receipts page (records baked in
  // at build time). Verdict shapes, straight from the runner:
  //   verify: { result, summary, findings: [string], judged_at, judge }
  //   scan:   { result, findings_count, findings: [{line, rule, message}],
  //             scanned_at, scanner }
  let { jobId = '', status = '', verdict = null, error = '' } = $props();

  const resultClass = (r) =>
    'verdict-result r-' + String(r || '').toLowerCase().replace(/[^a-z]+/g, '-');
</script>

<div class="job-view">
  {#if jobId}
    <p class="job-id">Job <code>{jobId}</code></p>
  {/if}

  {#if error}
    <p class="job-error" role="alert">{error}</p>
  {:else if status === 'queued' || status === 'running'}
    <p class="job-status">
      <span class="pulse-dot" aria-hidden="true"></span>
      Status: <strong>{status}</strong> — the runner polls every 15 minutes;
      this panel checks again on its own. Verdicts typically land within ~15 minutes.
    </p>
  {:else if verdict}
    <p class={resultClass(verdict.result)}>{verdict.result}</p>
    {#if verdict.summary}
      <p class="verdict-summary">{verdict.summary}</p>
    {/if}
    {#if verdict.findings && verdict.findings.length}
      <ul class="verdict-findings">
        {#each verdict.findings as f}
          {#if typeof f === 'string'}
            <li>{f}</li>
          {:else}
            <li>
              <strong>{f.rule}</strong> — line {f.line}: {f.message}
            </li>
          {/if}
        {/each}
      </ul>
    {/if}
    {#if verdict.findings_count !== undefined}
      <p class="verdict-meta">Findings: {verdict.findings_count}</p>
    {/if}
    {#if verdict.judge}
      <p class="verdict-meta">Judge: {verdict.judge}</p>
    {/if}
    {#if verdict.scanner}
      <p class="verdict-meta">Scanner: {verdict.scanner}</p>
    {/if}
    {#if verdict.judged_at}
      <p class="verdict-meta">Judged at {verdict.judged_at}</p>
    {/if}
    {#if verdict.scanned_at}
      <p class="verdict-meta">Scanned at {verdict.scanned_at}</p>
    {/if}
  {/if}
</div>
