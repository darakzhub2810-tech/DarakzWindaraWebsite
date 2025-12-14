const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

function copyLink(btn) {
  const link = btn.dataset.link;
  navigator.clipboard.writeText(link);
  btn.innerText = "Copied!";
  setTimeout(() => btn.innerText = "Copy Link", 1500);
}
