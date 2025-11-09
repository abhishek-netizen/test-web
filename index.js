const imagePath = [
  "assets/IMG_1.JPG",
  "assets/IMG_3.JPG",
  "assets/IMG_4.JPG",
  "assets/IMG_5.JPG",
  "assets/IMG_6.JPG",
  "assets/IMG_7.JPG",
  "assets/IMG_8.JPG",
  "assets/IMG_9.JPG"
];

const carouselInner = document.querySelector(".carousel-inner");

imagePath.forEach((path, index) => {
  const carouselItem = document.createElement("div");
  carouselItem.classList.add("carousel-item");
  if (index === 0) carouselItem.classList.add("active");

  const imgElement = document.createElement("img");
  imgElement.src = path;
  imgElement.alt = `Photo ${index + 1}`;
  imgElement.classList.add("d-block", "carousel-image");

  carouselItem.appendChild(imgElement);
  carouselInner.appendChild(carouselItem);
});