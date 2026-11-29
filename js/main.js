/* ReEvent — interaksi sisi klien (prototipe) */

document.addEventListener("DOMContentLoaded", function () {
  const data = Array.isArray(window.MATERIALS) ? window.MATERIALS : [];

  // Menu mobile
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Featured materials di halaman Home
  const featured = document.getElementById("featured-materials");
  if (featured) {
    data.slice(0, 3).forEach(function (item) {
      const card = document.createElement("article");
      card.className = "material-card";

      const image = document.createElement("div");
      image.className = "image-placeholder";
      image.setAttribute("role", "img");
      image.setAttribute("aria-label", "Foto " + item.name);
      const caption = document.createElement("span");
      caption.textContent = "MATERIAL PHOTO";
      image.appendChild(caption);

      const body = document.createElement("div");
      body.className = "material-card-body";

      const title = document.createElement("h3");
      title.textContent = item.name;
      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = item.category + " · " + item.location;
      const pill = document.createElement("span");
      pill.className = "pill";
      pill.textContent = item.model;

      body.append(title, meta, pill);
      card.append(image, body);
      featured.appendChild(card);
    });
  }
});
