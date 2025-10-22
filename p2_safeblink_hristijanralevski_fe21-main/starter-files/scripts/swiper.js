// SWIPER LOGIC

export function renderSwiper() {
  return new Swiper(".sliderIzbori.swiper", {
    loop: false,
    spaceBetween: 30,
    slidesPerView: "auto",

    // Pagination
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      dynamicBullets: true,
    },

    // Navigation arrows
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
}
