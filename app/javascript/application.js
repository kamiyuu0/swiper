// Entry point for the build script in your package.json
import "@hotwired/turbo-rails"
import "./controllers"

const swiper = new Swiper('.swiper', {
  // Optional parameters
  loop: true,
    autoplay: {
    delay: 3000,
    },
});