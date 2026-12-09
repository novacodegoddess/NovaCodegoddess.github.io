<script>
  // Site nav — one component for all ten pages. The top bar carries
  // the brand and the menu trigger; the primary navigation is the
  // slide-out drawer (gold on black, like the lightbox): it slides in
  // with staggered link reveals, closes on backdrop click, Esc, and
  // link click, traps Tab while open, and returns focus to the trigger
  // on close. With prefers-reduced-motion the slide is skipped (the
  // animations are disabled in global.css) and the drawer simply is.
  let { current } = $props();
  const links = [
    { id: 'index', href: 'index.html', label: 'Home' },
    { id: 'huntress', href: 'huntress.html', label: 'Huntress' },
    { id: 'empire', href: 'empire.html', label: 'The Empire' },
    { id: 'omni', href: 'omni.html', label: 'The Omni Language' },
    { id: 'mind', href: 'mind.html', label: 'The Mind' },
    { id: 'senses', href: 'senses.html', label: 'The Senses' },
    { id: 'agora', href: 'agora.html', label: 'The Agora' },
    { id: 'eve', href: 'eve.html', label: 'Eve' },
    { id: 'gallery', href: 'gallery.html', label: 'In Frame' },
    { id: 'brokerage', href: 'brokerage.html', label: 'Brokerage' },
    { id: 'tools', href: 'tools.html', label: 'Tools' },
    { id: 'instruments', href: 'instruments.html', label: 'Instruments' },
    { id: 'oracle', href: 'oracle.html', label: 'The Oracle' },
    { id: 'arcade', href: 'arcade.html', label: 'The Arcade' },
    { id: 'garden', href: 'garden.html', label: 'Circuit Garden' },
    { id: 'receipts', href: 'receipts.html', label: 'Receipts' },
  ];

  let open = $state(false);
  let menuBtn = $state(null);
  let drawerEl = $state(null);
  let lastFocus = null;

  function openDrawer() {
    lastFocus = document.activeElement;
    open = true;
    document.body.style.overflow = 'hidden';
    // Focus the close button once the drawer is in the DOM.
    queueMicrotask(() => drawerEl?.querySelector('.drawer-close')?.focus());
  }
  function closeDrawer(restore = true) {
    open = false;
    document.body.style.overflow = '';
    if (restore) {
      if (lastFocus && lastFocus.focus) lastFocus.focus();
      else menuBtn?.focus();
    }
  }
  function onKeydown(e) {
    if (!open) return;
    if (e.key === 'Escape') {
      closeDrawer();
    } else if (e.key === 'Tab' && drawerEl) {
      const focusables = drawerEl.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }
</script>

<svelte:window onkeydown={onKeydown} />

<nav class="site-nav" aria-label="Site">
  <div class="wrap nav-inner">
    <a class="brand" href="index.html">Nova<span>Codegoddess</span></a>
    <button
      class="menu-btn"
      type="button"
      bind:this={menuBtn}
      aria-haspopup="true"
      aria-expanded={open}
      aria-controls="temple-drawer"
      onclick={openDrawer}
    >
      <span class="menu-bars" aria-hidden="true"><span></span><span></span><span></span></span>
      Menu
    </button>
  </div>
</nav>

{#if open}
  <div class="drawer-backdrop" aria-hidden="true" onclick={() => closeDrawer()}></div>
  <div
    class="drawer"
    id="temple-drawer"
    role="dialog"
    aria-modal="true"
    aria-label="Site navigation"
    bind:this={drawerEl}
  >
    <div class="drawer-head">
      <span class="drawer-brand">Nova<span>Codegoddess</span></span>
      <button class="drawer-close" type="button" aria-label="Close menu" onclick={() => closeDrawer()}>×</button>
    </div>
    <ul class="drawer-links">
      {#each links as link, i}
        <li style="--i:{i}">
          <a
            href={link.href}
            aria-current={current === link.id ? 'page' : undefined}
            onclick={() => closeDrawer(false)}
          >{link.label}</a>
        </li>
      {/each}
    </ul>
    <p class="drawer-motto">Sexy is the surface.<br />Power is the architecture.</p>
  </div>
{/if}
