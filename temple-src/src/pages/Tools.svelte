<script>
  // The broker's working counters, wired to the live API. Submitting a
  // claim or a script creates a REAL job in the broker's queue; the
  // panels poll the job every ~10 s and render the verdict when the
  // runner lands it. Honest framing, stated on the page itself:
  // verdicts come from an automated tool-using judge under the
  // cold-judge protocol, turnaround is typically ~15 minutes, and
  // intake is free during beta.
  import { onDestroy } from 'svelte';
  import Nav from '../lib/Nav.svelte';
  import Footer from '../lib/Footer.svelte';
  import VerdictView from '../lib/VerdictView.svelte';
  import { reveal } from '../lib/reveal.js';

  const API = 'https://goddess-broker.thepeacockdesignco.workers.dev';
  const POLL_MS = 10000;

  function blankJob() {
    return { id: '', status: '', verdict: null, error: '', busy: false, attempts: 0 };
  }
  let verifyJob = $state(blankJob());
  let scanJob = $state(blankJob());
  let lookupJob = $state(blankJob());

  let claim = $state('');
  let artifact1 = $state('');
  let artifact2 = $state('');
  let artifact3 = $state('');
  let script = $state('');
  let lookupId = $state('');

  const timers = { verify: null, scan: null, lookup: null };

  function stopPoll(key) {
    if (timers[key]) {
      clearInterval(timers[key]);
      timers[key] = null;
    }
  }

  async function fetchJob(job, key) {
    try {
      const res = await fetch(`${API}/v1/verify/${encodeURIComponent(job.id)}`);
      if (res.status === 404) {
        // KV reads can lag a fresh write by up to ~45 s at the edge, so
        // a 404 in the first minute is treated as "still propagating"
        // and polling continues; only a persistent 404 is reported.
        job.attempts += 1;
        if (job.attempts >= 6) {
          job.error = 'No job with that id exists in the broker’s records.';
          job.status = '';
          stopPoll(key);
        }
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      job.status = data.status || '';
      job.verdict = data.verdict || null;
      if (job.status === 'done' || job.status === 'error') {
        if (job.status === 'error' && !job.verdict) {
          job.error = 'The job ended in an error state on the runner — no verdict was produced, and none will be invented here.';
        }
        stopPoll(key);
      }
    } catch {
      // A transient fetch failure (KV propagation can lag ~45 s after a
      // write) is not a verdict: keep polling and say nothing false.
      if (job.status === 'done') stopPoll(key);
    }
  }

  function startPoll(job, key) {
    stopPoll(key);
    fetchJob(job, key);
    timers[key] = setInterval(() => fetchJob(job, key), POLL_MS);
  }

  async function submitVerify(e) {
    e.preventDefault();
    if (verifyJob.busy) return;
    verifyJob.busy = true;
    stopPoll('verify');
    Object.assign(verifyJob, blankJob(), { busy: true });
    try {
      const artifacts = [artifact1, artifact2, artifact3]
        .map((a) => a.trim())
        .filter(Boolean);
      const res = await fetch(`${API}/v1/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ claim: claim.trim(), artifacts }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || !data.job_id) {
        verifyJob.error =
          (data && data.detail) || 'The broker refused the submission. A claim must be a non-empty string.';
        return;
      }
      verifyJob.id = data.job_id;
      verifyJob.status = data.status || 'queued';
      startPoll(verifyJob, 'verify');
    } catch {
      verifyJob.error = 'The broker could not be reached. Nothing was submitted.';
    } finally {
      verifyJob.busy = false;
    }
  }

  async function submitScan(e) {
    e.preventDefault();
    if (scanJob.busy) return;
    scanJob.busy = true;
    stopPoll('scan');
    Object.assign(scanJob, blankJob(), { busy: true });
    try {
      const res = await fetch(`${API}/v1/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || !data.job_id) {
        scanJob.error =
          (data && data.detail) || 'The broker refused the submission. A script must be a non-empty string.';
        return;
      }
      scanJob.id = data.job_id;
      scanJob.status = data.status || 'queued';
      startPoll(scanJob, 'scan');
    } catch {
      scanJob.error = 'The broker could not be reached. Nothing was submitted.';
    } finally {
      scanJob.busy = false;
    }
  }

  function submitLookup(e) {
    e.preventDefault();
    const id = lookupId.trim();
    if (!id) return;
    stopPoll('lookup');
    Object.assign(lookupJob, blankJob(), { id, status: 'queued' });
    startPoll(lookupJob, 'lookup');
  }

  onDestroy(() => {
    stopPoll('verify');
    stopPoll('scan');
    stopPoll('lookup');
  });
</script>

<Nav current="tools" />

<header class="page-head">
  <div class="wrap">
    <div class="rule"></div>
    <h1>The <span class="thin shimmer">Tools</span></h1>
    <p>
      The broker's counters, open to the browser. Verdicts are produced by an automated
      tool-using judge under the cold-judge protocol — it reads the evidence itself and names
      its mechanism in every verdict. Scans are run by Tripwire. Turnaround is typically
      ~15 minutes, and intake is <strong>free during beta</strong>.
    </p>
  </div>
</header>

<main>
  <section class="wrap" aria-label="Verification audit tool">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>Verification Audit</h2>
      <p>State a claim plainly, and point at its evidence. The judge works from primary artifacts — give it the tree, the file, the record, not a summary of them.</p>
    </div>

    <form class="tool-panel reveal" use:reveal onsubmit={submitVerify}>
      <div class="field">
        <label for="claim">Your claim</label>
        <textarea
          id="claim"
          bind:value={claim}
          rows="4"
          required
          placeholder="e.g. PR #147 merged to Omni main as 082e40e9 and step8 is 160."
        ></textarea>
      </div>
      <div class="field">
        <label for="artifact1">Artifact URL <span>(optional)</span></label>
        <input id="artifact1" type="url" bind:value={artifact1} placeholder="https://… (a file, a page, a record the judge should read)" />
      </div>
      <div class="field">
        <label for="artifact2">Artifact URL <span>(optional)</span></label>
        <input id="artifact2" type="url" bind:value={artifact2} placeholder="https://…" />
      </div>
      <div class="field">
        <label for="artifact3">Artifact URL <span>(optional)</span></label>
        <input id="artifact3" type="url" bind:value={artifact3} placeholder="https://…" />
      </div>
      <button class="btn btn-solid" type="submit" disabled={verifyJob.busy}>
        {verifyJob.busy ? 'Submitting…' : 'Submit for Judgment'}
      </button>
      <VerdictView
        jobId={verifyJob.id}
        status={verifyJob.status}
        verdict={verifyJob.verdict}
        error={verifyJob.error}
      />
    </form>
  </section>

  <section class="wrap" aria-label="Shell scan tool">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>Shell Scan</h2>
      <p>Paste a shell script and Tripwire walks it for the hazards that let broken gates report green. The script is scanned as text — it is never executed.</p>
    </div>

    <form class="tool-panel reveal" use:reveal onsubmit={submitScan}>
      <div class="field">
        <label for="script">Shell script</label>
        <textarea
          id="script"
          class="mono"
          bind:value={script}
          rows="8"
          required
          spellcheck="false"
          placeholder="#!/bin/sh&#10;# your script here"
        ></textarea>
      </div>
      <button class="btn btn-solid" type="submit" disabled={scanJob.busy}>
        {scanJob.busy ? 'Submitting…' : 'Submit for Scanning'}
      </button>
      <VerdictView
        jobId={scanJob.id}
        status={scanJob.status}
        verdict={scanJob.verdict}
        error={scanJob.error}
      />
    </form>
  </section>

  <section class="wrap" aria-label="Check an existing job">
    <div class="sec-head reveal" use:reveal>
      <div class="rule"></div>
      <h2>Already submitted?</h2>
      <p>A job id is a receipt in itself. Enter one and its record — status and verdict — is read back from the broker.</p>
    </div>

    <form class="tool-panel reveal" use:reveal onsubmit={submitLookup}>
      <div class="field">
        <label for="lookup">Job id</label>
        <input id="lookup" class="mono" type="text" bind:value={lookupId} required placeholder="00000000-0000-0000-0000-000000000000" />
      </div>
      <button class="btn btn-ghost" type="submit">Check the Job</button>
      <VerdictView
        jobId={lookupJob.id}
        status={lookupJob.status}
        verdict={lookupJob.verdict}
        error={lookupJob.error}
      />
    </form>
  </section>
</main>

<Footer />
