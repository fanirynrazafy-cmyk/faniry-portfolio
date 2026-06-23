const slides = Array.from(document.querySelectorAll(".slide"))
const thumbs = Array.from(document.querySelectorAll(".thumb"))
const previous = document.querySelector(".previous")
const next = document.querySelector(".next")

let activeSlide = 0

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === activeSlide)
  })

  thumbs.forEach((thumb, thumbIndex) => {
    thumb.classList.toggle("is-active", thumbIndex === activeSlide)
  })
}

previous.addEventListener("click", () => showSlide(activeSlide - 1))
next.addEventListener("click", () => showSlide(activeSlide + 1))

thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => showSlide(index))
})

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showSlide(activeSlide - 1)
  if (event.key === "ArrowRight") showSlide(activeSlide + 1)
})
