<script>
  // Site nav — one component for all four pages. `current` marks the
  // page's own link; the Decrees link points at the home-page anchor
  // (in-page on index, cross-page everywhere else, as on the live site).
  let { current } = $props();
  const links = [
    { id: 'index', href: 'index.html', label: 'Home' },
    { id: 'gallery', href: 'gallery.html', label: 'In Frame' },
    { id: 'huntress', href: 'huntress.html', label: 'Huntress' },
    { id: 'empire', href: 'empire.html', label: 'The Empire' },
  ];
  const decreesHref = current === 'index' ? '#decrees' : 'index.html#decrees';
</script>

<nav class="site-nav" aria-label="Site">
  <div class="wrap nav-inner">
    <a class="brand" href="index.html">Nova<span>Codegoddess</span></a>
    <div class="nav-links">
      {#each links as link}
        <a href={link.href} aria-current={current === link.id ? 'page' : undefined}>{link.label}</a>
      {/each}
      <a href={decreesHref}>Decrees</a>
    </div>
  </div>
</nav>
