const faqSearch = document.querySelector("#faq-search");
const faqItems = [...document.querySelectorAll(".faq-item")];
const emptyState = document.querySelector(".empty-state");

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function filterFaqs() {
  const query = normalize(faqSearch.value.trim());
  let visibleCount = 0;

  faqItems.forEach((item) => {
    const isVisible = query.length === 0 || normalize(item.textContent).includes(query);
    item.hidden = !isVisible;
    visibleCount += isVisible ? 1 : 0;

    if (query.length > 0 && isVisible) {
      item.open = true;
    }
  });

  emptyState.hidden = visibleCount > 0;
}

if (faqSearch && emptyState) {
  faqSearch.addEventListener("input", filterFaqs);
}
