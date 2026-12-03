<script>
  // The arched portrait figure (index hero + manifesto, huntress hero,
  // empire stance): framed img + italic caption, four uses on the live
  // site, one component here.
  let {
    src, srcset, sizes, width, height, alt, caption,
    frameClass = '', eager = false, delay = undefined,
  } = $props();
</script>

<figure style="margin:0">
  <div class="portrait-frame {frameClass}">
    <img
      {src} {srcset} {sizes} {width} {height} {alt}
      fetchpriority={eager ? 'high' : undefined}
      loading={eager ? undefined : 'lazy'}
      decoding={eager ? undefined : 'async'}
    />
  </div>
  <figcaption class="portrait-caption">{caption}</figcaption>
</figure>
