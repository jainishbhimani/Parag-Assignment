//  On click show product name in alert //

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => {
    alert(
      "Product: " +
        card.querySelector("h2").innerText +
        " has been added to your cart!"
    );
  });
});

//   Scroll to top button //

const scrollToTopBtn = document.getElementById("scrollToTopBtn");

window.addEventListener("scroll", () => {
  scrollToTopBtn.style.display = window.scrollY > 100 ? "block" : "none";
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
