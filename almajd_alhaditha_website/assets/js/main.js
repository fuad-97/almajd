(function(){
  const toast = document.getElementById("toast");
  const toastTitle = document.getElementById("toastTitle");
  const toastDesc = document.getElementById("toastDesc");

  function showToast(title, desc){
    if(!toast) return;
    toastTitle.textContent = title || "تم";
    toastDesc.textContent = desc || "";
    toast.classList.add("show");
    window.clearTimeout(window.__t);
    window.__t = window.setTimeout(()=> toast.classList.remove("show"), 3800);
  }

  // Smooth scroll for anchor links
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if(!a) return;
    const id = a.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:"smooth", block:"start"});
      history.replaceState(null, "", "#" + id);
    }
  });

  // Copy email/phone quick actions
  document.addEventListener("click", (e)=>{
    const btn = e.target.closest("[data-copy]");
    if(!btn) return;
    const val = btn.getAttribute("data-copy");
    navigator.clipboard?.writeText(val).then(()=>{
      showToast("تم النسخ", val);
    }).catch(()=>{
      showToast("تعذر النسخ", "انسخ يدويًا: " + val);
    });
  });
})();
