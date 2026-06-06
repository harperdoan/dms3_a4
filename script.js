const imageCards = document.querySelectorAll(".photo-card img");

imageCards.forEach((img) => {
  img.addEventListener("error", () => {
    const parent = img.closest(".photo-card");
    img.style.display = "none";

    if (!parent.querySelector(".missing-image")) {
      const placeholder = document.createElement("div");
      placeholder.className = "missing-image";
      placeholder.innerHTML = `
        <span>📌 image placeholder</span>
        <small>Image not loaded. Check the file name in the images folder.</small>
      `;
      parent.insertBefore(placeholder, parent.querySelector("figcaption"));
    }
  });
});

const style = document.createElement("style");
style.textContent = `
  .missing-image {
    aspect-ratio: 4 / 3;
    border-radius: 20px;
    background:
      linear-gradient(135deg, rgba(255, 203, 216, 0.45), rgba(255, 255, 255, 0.08)),
      repeating-linear-gradient(
        45deg,
        rgba(255,255,255,0.08),
        rgba(255,255,255,0.08) 10px,
        rgba(255,255,255,0.02) 10px,
        rgba(255,255,255,0.02) 20px
      );
    display: grid;
    place-items: center;
    text-align: center;
    padding: 1rem;
    color: #fff7f8;
  }

  .missing-image span {
    display: block;
    font-weight: 800;
    font-size: 1.1rem;
  }

  .missing-image small {
    display: block;
    margin-top: .35rem;
    opacity: .8;
  }
`;
document.head.appendChild(style);