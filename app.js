const logoInput = document.getElementById("logoInput");
const logoPreview = document.getElementById("logoPreview");
const umbrellaImage = document.getElementById("umbrellaImage");
const downloadBtn = document.getElementById("downloadBtn");

const uploadBtn = document.getElementById("uploadBtn");

uploadBtn.addEventListener("click", () => {
  logoInput.click();
});

let currentColor = "pink";

// Handle color change
document.querySelectorAll(".swatch").forEach((btn) => {
  btn.addEventListener("click", () => {
    const imgSrc = btn.getAttribute("data-img");
    currentColor = btn.getAttribute("data-color");
    umbrellaImage.src = imgSrc;
    document.body.style.backgroundColor =
      currentColor === "pink"
        ? "#ffeaea"
        : currentColor === "blue"
        ? "#eaf3ff"
        : "#fffdeaff";
  });
});

// Upload logo
logoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    logoPreview.src = ev.target.result;
    logoPreview.style.display = "block";
  };
  reader.readAsDataURL(file);
});

// Download preview (exact same as preview)
downloadBtn.addEventListener("click", () => {
  const umbrella = umbrellaImage;
  const logo = logoPreview;

  const umbrellaRect = umbrella.getBoundingClientRect();
  const logoRect = logo.getBoundingClientRect();

  const canvas = document.createElement("canvas");
  canvas.width = umbrella.naturalWidth;
  canvas.height = umbrella.naturalHeight;
  const ctx = canvas.getContext("2d");

  const img = new Image();
  img.src = umbrella.src;
  img.onload = () => {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    if (logo.src && logo.style.display !== "none") {
      const previewRect = document
        .querySelector(".umbrella-wrapper")
        .getBoundingClientRect();

      const xRatio = canvas.width / previewRect.width;
      const yRatio = canvas.height / previewRect.height;

      const logoX = (logoRect.left - previewRect.left) * xRatio;
      const logoY = (logoRect.top - previewRect.top) * yRatio;
      const logoW = logoRect.width * xRatio;
      const logoH = logoRect.height * yRatio;

      ctx.drawImage(logo, logoX, logoY, logoW, logoH);

      const link = document.createElement("a");
      link.download = `umbrella-${currentColor}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };
});
