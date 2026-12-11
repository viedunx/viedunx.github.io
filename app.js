(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- intro ---------- */
  const intro = $("#intro");
  let n = 3;
  const endIntro = () => intro.classList.add("done");
  const iv = setInterval(() => {
    n--;
    if (n <= 0) { clearInterval(iv); endIntro(); return; }
    $$("#introCount span").forEach((s) => (s.textContent = pad(n)));
  }, 500);
  $("#introSkip").onclick = () => { clearInterval(iv); endIntro(); };

  /* ---------- timecode ---------- */
  const t0 = performance.now();
  setInterval(() => {
    const t = (performance.now() - t0) / 1000;
    $("#timecode").textContent = `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(Math.floor(t) % 60)}:${pad(Math.floor((t % 1) * 25))}`;
  }, 40);

  /* ---------- marquee ---------- */
  const brands = ["Xanh SM", "Ignis", "Delco Farm", "Cava Uniform", "Tùng Moscow", "Sonibee", "UPYO", "Dr. Xuân Đào", "Lena by Lemanic", "Jealous House", "Luisa Signature", "Áo dài Thủy Tiên", "Lusie Luxury", "Journey Official", "AZS Agency", "DROPX", "Sun Urban City", "Rox Living", "Welly Fitness", "Kosmik Concert", "Y Concert", "Giai Điệu Tổ Quốc", "Vũ Trụ Cò Bay", "ADELA", "Time School", "Millon (France)", "Artviet", "TenDigital (Singapore)", "Anh Nam Thơm Review"];
  $("#marquee").innerHTML = [...brands, ...brands].map((b) => `<span>${esc(b)}</span>`).join("");
  $("#driveAll").href = DRIVE_ROOT;

  /* ---------- project sections (per-card aspect ratio, muted 10s autoplay) ---------- */
  const thumb = (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w640`;
  const mediaCard = (v, i) => {
    const [title, driveId, preview, ratio = "v", customAr] = v;
    const isWide = ratio === "w";
    const modalRatio = ratio === "v" ? "v" : "h";
    const arStyle = customAr ? ` style="aspect-ratio:${customAr}"` : "";
    const mediaHTML = preview
      ? `<span class="ph">LOADING</span><video class="card-vid${isWide ? " contain" : ""}" autoplay muted loop playsinline webkit-playsinline preload="none" data-src="${MEDIA_BASE}${preview}"></video>`
      : `<span class="ph">LOADING</span>
         <img loading="lazy" referrerpolicy="no-referrer" alt="" src="${thumb(driveId)}" onload="this.classList.add('ok');if(this.previousElementSibling)this.previousElementSibling.remove()" onerror="if(!this.dataset.r){this.dataset.r=1;setTimeout(()=>{this.src=this.src+'&t='+Date.now()},1200)}else if(this.previousElementSibling){this.previousElementSibling.textContent='▶ PREVIEW'}">`;
    return `
      <button class="card ${ratio}${preview ? " has-vid" : ""}"${arStyle} data-id="${driveId || ""}" data-preview="${preview || ""}" data-title="${esc(title)}" data-ratio="${modalRatio}">
        ${mediaHTML}
        <span class="idx">${pad(i + 1)}</span>
        <span class="play">${driveId ? "🔊" : "▶"}</span>
        <span class="cap"><span>CLIP ${pad(i + 1)}</span><b>${esc(title)}</b></span>
      </button>`;
  };
  const tiktokCard = (v, i, handle = "visualism_vie") => `
    <button class="card v tt" data-tt="${v[1]}" data-handle="${esc(handle)}" data-title="${esc(v[0])}" data-ratio="v">
      ${v[3] ? `<img class="tt-thumb ok" loading="lazy" alt="" src="${MEDIA_BASE}${v[3]}">` : ""}
      <span class="tt-scrim" aria-hidden="true"></span>
      <span class="idx">♪ TIKTOK</span>
      <span class="views"><b>${esc(v[2])}</b><span>LƯỢT XEM</span></span>
      <span class="play">▶</span>
      <span class="cap"><span>TOP ${pad(i + 1)}</span><b>${esc(v[0])}</b></span>
    </button>`;

  $$(".slide.project").forEach((sec) => {
    const data = PROJECTS[sec.dataset.key];
    const panelsHTML = data.tabs.map((t, i) => {
      const moreText = t.tiktok ? "Mở kênh TikTok ↗" : "Xem thêm trên Drive ↗";
      const badge = data.tabs.length > 1 ? `<span class="panel-num mono">${pad(i + 1)}</span>` : "";
      return `
        <div class="panel">
          <div class="panel-info">
            <h3>${badge}${esc(t.name)}</h3>
            <p>${esc(t.desc)}</p>
            <div class="tags">${t.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
            <a class="more" href="${t.more}" target="_blank" rel="noopener">${moreText}</a>
            <p class="count">${pad(t.videos.length)} video</p>
          </div>
          <div class="grid mixed">${t.videos.map((v, j) => (t.tiktok ? tiktokCard(v, j, t.handle) : mediaCard(v, j))).join("")}</div>
        </div>`;
    }).join("");
    sec.innerHTML = `
      <div class="glass-sheet">
        <div class="sheet-bar mono">
          <div>${data.num} · ARCHIVE</div>
          <div class="dots3"><span></span><span class="o"></span><span class="r"></span></div>
          <div>${pad(data.tabs.length)} GROUP${data.tabs.length > 1 ? "S" : ""}</div>
        </div>
        <div class="slide-head">
          <div>
            <h2>${esc(data.title)}</h2>
            <p class="sub">${esc(data.sub)}</p>
          </div>
        </div>
        <div class="panel-stack">${panelsHTML}</div>
      </div>`;
  });

  /* ---------- smart lookahead prefetch + iOS decoder recycling ---------- */
  const isMobile = matchMedia("(max-width: 820px)").matches || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const MAX_CONCURRENT = isMobile ? 2 : 4;
  const PRELOAD_MARGIN = isMobile ? 450 : 1000;
  const RELEASE_MARGIN = isMobile ? 1400 : 3500;
  const queue = [];
  let active = 0;

  const isNear = (v, margin) => {
    const r = v.getBoundingClientRect();
    return r.bottom >= -margin && r.top <= innerHeight + margin;
  };

  const tryPlay = (v) => {
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  };

  // Free off-screen decoders so iPhone/Safari never hits its ~12-16 hardware video limit
  const releaseFarVideos = () => {
    if (!isMobile) return;
    $$(".card-vid").forEach((v) => {
      if (v.dataset.loaded && !isNear(v, RELEASE_MARGIN)) {
        v.pause();
        v.removeAttribute("src");
        v.load();
        v.classList.remove("ok");
        delete v.dataset.loaded;
        delete v.dataset.loading;
        delete v.dataset.done;
      }
    });
  };

  const pump = () => {
    while (active < MAX_CONCURRENT && queue.length) {
      let bestIdx = 0, bestDist = Infinity;
      for (let i = 0; i < queue.length; i++) {
        const r = queue[i].getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - innerHeight / 2);
        if (d < bestDist) { bestDist = d; bestIdx = i; }
      }
      const v = queue.splice(bestIdx, 1)[0];
      if (!v || v.dataset.loaded || v.dataset.loading) continue;
      if (!isNear(v, PRELOAD_MARGIN + 150)) continue;
      v.dataset.loading = "1";
      active++;
      const done = () => {
        if (v.dataset.done) return;
        v.dataset.done = "1";
        v.dataset.loaded = "1";
        v.classList.add("ok");
        const ph = v.previousElementSibling;
        if (ph && ph.classList.contains("ph")) ph.remove();
        if (isNear(v, 200)) tryPlay(v);
        active--;
        releaseFarVideos();
        pump();
      };
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.setAttribute("webkit-playsinline", "");
      v.addEventListener("loadeddata", done, { once: true });
      v.addEventListener("canplay", () => { if (isNear(v, 200)) tryPlay(v); }, { once: true });
      v.addEventListener("error", done, { once: true });
      v.preload = "auto";
      v.src = v.dataset.src;
      v.load();
      tryPlay(v);
    }
  };

  const loadIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) {
        if (!v.dataset.loaded && !v.dataset.loading && !queue.includes(v)) {
          queue.push(v);
        }
      } else {
        const idx = queue.indexOf(v);
        if (idx >= 0) queue.splice(idx, 1);
      }
    });
    pump();
  }, { rootMargin: `${PRELOAD_MARGIN}px 0px`, threshold: 0 });

  const playIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) {
        if (v.dataset.loaded) tryPlay(v);
      } else if (!v.paused) {
        v.pause();
      }
    });
    releaseFarVideos();
  }, { rootMargin: "150px 0px", threshold: 0.05 });

  $$(".card-vid").forEach((v) => { loadIO.observe(v); playIO.observe(v); });

  // Resume visible videos on first touch (unlocks iOS Safari / Zalo WebView autoplay)
  const unlockTouch = () => {
    $$(".card-vid").forEach((v) => {
      if (v.dataset.loaded && v.paused && isNear(v, 150)) tryPlay(v);
    });
  };
  document.addEventListener("touchstart", unlockTouch, { passive: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) unlockTouch(); });

  /* ---------- modal ---------- */
  const modal = $("#modal"), box = $("#modalBox"), body = $("#modalBody");
  const openModal = (title, contentHTML, link, ratio, note) => {
    $$(".card-vid").forEach((v) => { if (!v.paused) v.pause(); });
    $("#modalTitle").textContent = title;
    const linkEl = $("#modalLink");
    if (link) { linkEl.href = link; linkEl.style.display = ""; } else { linkEl.style.display = "none"; }
    $("#modalNote").textContent = note;
    box.classList.toggle("v", ratio === "v");
    body.innerHTML = contentHTML;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };
  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    body.innerHTML = "";
    // Resume visible card videos
    $$(".card-vid").forEach((v) => {
      const r = v.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight && v.src) v.play().catch(() => {});
    });
  };
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".card");
    if (!c) return;
    if (c.dataset.tt) {
      const h = c.dataset.handle || "visualism_vie";
      openModal(c.dataset.title, `<iframe src="https://www.tiktok.com/embed/v2/${c.dataset.tt}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`, `https://www.tiktok.com/@${h}/video/${c.dataset.tt}`, "v", "Video nhúng từ TikTok");
    } else if (c.dataset.id) {
      openModal(c.dataset.title, `<iframe src="https://drive.google.com/file/d/${c.dataset.id}/preview" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`, `https://drive.google.com/file/d/${c.dataset.id}/view`, c.dataset.ratio, "Bản full có tiếng");
    } else if (c.dataset.preview) {
      openModal(c.dataset.title, `<video src="${MEDIA_BASE}${c.dataset.preview}" controls autoplay loop playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"></video>`, "", c.dataset.ratio, "Bản preview 10s");
    }
  });
  $("#modalClose").onclick = closeModal;
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  /* ---------- vertical scroll navigation + mobile drawer ---------- */
  const slides = $$(".slide");
  const dots = $("#dots");
  const drawer = $("#mobileDrawer"), menuBtn = $("#menuBtn");
  dots.innerHTML = slides.map((s, i) => `<button class="nav-dot" data-go="${i}" title="${esc(s.dataset.title)}">${pad(i + 1)} ${esc(s.dataset.title)}</button>`).join("");
  if ($("#drawerList")) {
    $("#drawerList").innerHTML = slides.map((s, i) => `<button class="drawer-item" data-go="${i}"><span class="n">${pad(i + 1)}</span><span>${esc(s.dataset.title)}</span></button>`).join("");
  }
  const toggleDrawer = (open) => {
    if (!drawer) return;
    const next = open === undefined ? !drawer.classList.contains("open") : open;
    drawer.classList.toggle("open", next);
    drawer.setAttribute("aria-hidden", String(!next));
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(next));
  };
  if (menuBtn) menuBtn.onclick = () => toggleDrawer();
  if (drawer) drawer.addEventListener("click", (e) => { if (e.target === drawer) toggleDrawer(false); });

  let cur = 0;
  const setActive = (i) => {
    cur = Math.max(0, Math.min(slides.length - 1, i));
    $$(".nav-dot").forEach((d, j) => { d.classList.toggle("on", j === cur); d.classList.toggle("past", j < cur); });
    $$(".drawer-item").forEach((d, j) => d.classList.toggle("on", j === cur));
    $("#counter").textContent = `${pad(cur + 1)} / ${pad(slides.length)}`;
  };
  const go = (i) => {
    i = Math.max(0, Math.min(slides.length - 1, i));
    toggleDrawer(false);
    setActive(i);
    slides[i].scrollIntoView({ behavior: "smooth", block: "start" });
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-go]");
    if (!a) return;
    e.preventDefault();
    go(+a.dataset.go);
  });
  $("#prev").onclick = () => go(cur - 1);
  $("#next").onclick = () => go(cur + 1);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") return closeModal();
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const idx = slides.indexOf(en.target);
        if (idx >= 0) setActive(idx);
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
  slides.forEach((s) => io.observe(s));

  /* ---------- count-up ---------- */
  function countUp() {
    $$("[data-count]").forEach((el) => {
      const end = +el.dataset.count, suf = el.dataset.suffix || "", start = end > 1000 ? end - 30 : 0;
      const t1 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t1) / 1200), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(start + (end - start) * e) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- copy ---------- */
  $$(".copy").forEach((b) => (b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { }
    const t = $("#toast"); t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 1400);
  }));

  /* ---------- init ---------- */
  setActive(0);
  countUp();
  if (location.hash) {
    const k = slides.findIndex((s) => "#" + s.id === location.hash);
    if (k > 0) setTimeout(() => go(k), 100);
  }
})();
