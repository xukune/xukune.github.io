/* =========================================================
   xukun · 技术学习主页  —  交互脚本
   1. 顶栏滚动态
   2. 滚动入场（IntersectionObserver）
   3. 首屏打字机
   4. 导航高亮（滚动监听）
   5. 鼠标光晕
   6. 复制邮箱
   ========================================================= */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. 顶栏滚动态 ---------- */

  const header = document.getElementById("siteHeader");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 2. 滚动入场 ---------- */

  const revealEls = document.querySelectorAll(".reveal, .skill");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 3. 首屏打字机 ---------- */

  const typingEl = document.getElementById("typing");
  const phrases = [
    "计算机专业在读，方向：AI 与网络安全",
    "写代码，也写笔记，偶尔做点小工具",
    "用 Git 管理每一次尝试",
  ];

  if (typingEl) {
    if (reduceMotion) {
      typingEl.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const tick = () => {
        const current = phrases[phraseIndex];

        if (!deleting) {
          charIndex += 1;
          typingEl.textContent = current.slice(0, charIndex);

          if (charIndex === current.length) {
            deleting = true;
            setTimeout(tick, 1800);
            return;
          }
          setTimeout(tick, 68 + Math.random() * 60);
        } else {
          charIndex -= 1;
          typingEl.textContent = current.slice(0, charIndex);

          if (charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(tick, 420);
            return;
          }
          setTimeout(tick, 28);
        }
      };

      setTimeout(tick, 520);
    }
  }

  /* ---------- 4. 导航高亮 ---------- */

  const navLinks = Array.from(document.querySelectorAll(".nav a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
      });
    };

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.6] }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- 5. 鼠标光晕（仅精确指针设备） ---------- */

  const glow = document.querySelector(".cursor-glow");
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (glow && finePointer && !reduceMotion) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const render = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        document.body.classList.add("has-pointer");
        if (rafId === null) rafId = requestAnimationFrame(render);
      },
      { passive: true }
    );
  }

  /* ---------- 6. 复制邮箱 ---------- */

  const copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    const EMAIL = "xukunji62@gmail.com";
    const original = copyBtn.textContent;

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyBtn.textContent = "已复制 ✓";
      } catch (err) {
        copyBtn.textContent = EMAIL;
      }

      copyBtn.classList.add("is-done");
      setTimeout(() => {
        copyBtn.textContent = original;
        copyBtn.classList.remove("is-done");
      }, 1600);
    });
  }

  /* ---------- 页脚年份 ---------- */

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();