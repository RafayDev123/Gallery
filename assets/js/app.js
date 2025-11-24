var gallery = [
  "https://cdn.motor1.com/images/mgl/40NNmY/s1/4x3/bmw-i7-m70-xdrive-2023-im-test.webp",
  "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mercedes-Benz/Maybach-S-Class/10866/1690453886358/front-view-118.jpg",
  "https://www.motoringresearch.com/wp-content/uploads/2024/02/001-2024-Audi-RS6-Avant-GT.jpg",
  "https://media.architecturaldigest.com/photos/5968e518fde163455758e193/4:3/w_2632,h_1974,c_limit/Rolls%20Royce%20Phantom%202017%201.jpg"
];

var imgShow = document.getElementById("imgShow");
var currentIndex = 0;

function nextImg() {
  currentIndex = (currentIndex + 1) % gallery.length;
  imgShow.src = gallery[currentIndex];
}

function prevImg() {
  currentIndex = (currentIndex - 1 + gallery.length) % gallery.length;
  imgShow.src = gallery[currentIndex];
}
