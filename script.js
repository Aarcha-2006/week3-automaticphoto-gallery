let photos = [];
let currentIndex = 0;
const galleryEl = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

async function loadGallery() {
  const res = await fetch("photos.json");
  photos = await res.json();
  photos.forEach((photo, index) => {
    const card = document.createElement("div");
    card.className = "photo-card";
    card.innerHTML = `<img src="${photo.src}" alt="${photo.title}" loading="lazy" /><div class="caption">${photo.title}</div>`;
    card.addEventListener("click", () => openLightbox(index));
    galleryEl.appendChild(card);
  });
}

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.remove("hidden");
}
function closeLightbox() { lightbox.classList.add("hidden"); }
function updateLightbox() {
  const p = photos[currentIndex];
  lightboxImg.src = p.src;
  lightboxImg.alt = p.title;
  lightboxCaption.textContent = p.title;
}
function showNext() { currentIndex = (currentIndex + 1) % photos.length; updateLightbox(); }
function showPrev() { currentIndex = (currentIndex - 1 + photos.length) % photos.length; updateLightbox(); }

document.getElementById("closeBtn").addEventListener("click", closeLightbox);
document.getElementById("nextBtn").addEventListener("click", showNext);
document.getElementById("prevBtn").addEventListener("click", showPrev);
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") showNext();
  if (e.key === "ArrowLeft") showPrev();
});
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
loadGallery();
