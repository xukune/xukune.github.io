// v2：先只处理顶栏滚动态，其余交互下一步再加
const header = document.getElementById("siteHeader");

const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();