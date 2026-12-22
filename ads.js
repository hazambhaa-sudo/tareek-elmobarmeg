(() => {
  const config = window.APP_ADS;
  const publisherId = config && config.publisherId;
  const slots = config && config.slots && typeof config.slots === "object"
    ? config.slots
    : {};
  const validPublisher = /^ca-pub-\d+$/.test(publisherId || "");
  let scriptReady = false;
  let scriptStarted = false;

  function mountAds() {
    if (!validPublisher || !scriptReady) return;

    document.querySelectorAll("[data-ad-slot]").forEach(container => {
      const slot = slots[container.dataset.adSlot];
      if (!/^\d+$/.test(slot || "") || container.dataset.mounted === "true") return;

      container.dataset.mounted = "true";
      container.classList.add("is-ready");
      const ad = document.createElement("ins");
      ad.className = "adsbygoogle";
      ad.style.display = "block";
      ad.dataset.adClient = publisherId;
      ad.dataset.adSlot = slot;
      ad.dataset.adFormat = "auto";
      ad.dataset.fullWidthResponsive = "true";
      container.append(ad);

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        container.dataset.mounted = "false";
        container.textContent = "تعذر تحميل الإعلان.";
        console.error("AdSense slot failed to initialize.", error);
      }
    });
  }

  function hasConfiguredSlot() {
    return Array.from(document.querySelectorAll("[data-ad-slot]"))
      .some(container => /^\d+$/.test(slots[container.dataset.adSlot] || ""));
  }

  window.renderAdSlots = function () {
    if (!validPublisher || !hasConfiguredSlot() || scriptStarted) {
      mountAds();
      return;
    }

    scriptStarted = true;
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`;
    script.onload = () => {
      scriptReady = true;
      mountAds();
    };
    script.onerror = () => {
      console.error("AdSense script could not be loaded.");
      scriptStarted = false;
    };
    document.head.append(script);
  };
})();
