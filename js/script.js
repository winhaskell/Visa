// 1. 首页 3 图轮播逻辑
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function changeSlide(step) {
  goToSlide(currentSlide + step);
}

// 每 5 秒自动轮播
setInterval(() => {
  changeSlide(1);
}, 5000);

// 2. 手机端折叠菜单
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// 3. 国家地区筛选 + 关键词搜索
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".country-card");

let activeRegion = "all";

function filterCards() {
  const keyword = searchInput.value.trim().toLowerCase();

  cards.forEach((card) => {
    const region = card.getAttribute("data-region");
    const name = card.getAttribute("data-name").toLowerCase();

    const matchRegion = activeRegion === "all" || region === activeRegion;
    const matchKeyword = name.includes(keyword);

    card.style.display = matchRegion && matchKeyword ? "flex" : "none";
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeRegion = btn.getAttribute("data-region");
    filterCards();
  });
});

searchInput.addEventListener("input", filterCards);






// 4. 签证材料清单打勾进度与本地记忆
const checkboxes = document.querySelectorAll(".visa-check");
const progressText = document.getElementById("progressText");

function updateChecklistState() {
  let checkedCount = 0;
  const savedState = {};

  checkboxes.forEach((box) => {
    const id = box.getAttribute("data-id");
    savedState[id] = box.checked;
    if (box.checked) checkedCount++;
  });

  localStorage.setItem("visaChecklistProgress", JSON.stringify(savedState));
  if (progressText) {
    progressText.innerText = `已完成：${checkedCount} / ${checkboxes.length} 项`;
  }
}

// 页面加载时恢复上次勾选记录
const storedProgress = JSON.parse(localStorage.getItem("visaChecklistProgress") || "{}");
checkboxes.forEach((box) => {
  const id = box.getAttribute("data-id");
  if (storedProgress[id]) {
    box.checked = true;
  }
  box.addEventListener("change", updateChecklistState);
});
updateChecklistState();

// 重置清单按钮
function resetChecklist() {
  checkboxes.forEach((box) => (box.checked = false));
  updateChecklistState();
}
