// عناصر الصفحة
const linkInput = document.getElementById("linkInput");
const generateBtn = document.getElementById("generateBtn");
const qrContainer = document.getElementById("qrContainer");
const downloadBtn = document.getElementById("downloadBtn");
const fileInput = document.getElementById("fileInput");
const decodedText = document.getElementById("decodedText");
const decodedResult = document.getElementById("decodedResult");
const copyBtn = document.getElementById("copyBtn");

// توليد QR
generateBtn.addEventListener("click", () => {
  const link = linkInput.value.trim();
  if (!link) return alert("Please enter the link first");

  qrContainer.innerHTML = "";
  const qr = new QRCode(qrContainer, {
    text: link,
    width: 200,
    height: 200,
  });

  setTimeout(() => {
    const img = qrContainer.querySelector("img");
    if (img) {
      downloadBtn.style.display = "inline-block";
      downloadBtn.onclick = () => downloadQR(img);
    }
  }, 500);
});

// تحميل QR كصورة
function downloadQR(img) {
  const link = document.createElement("a");
  link.href = img.src;
  link.download = "QRCode.png";
  link.click();
}

// قراءة QR من الصورة
fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.src = e.target.result;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      context.drawImage(img, 0, 0, canvas.width, canvas.height);

      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, canvas.width, canvas.height);

      if (code) {
        decodedText.textContent = code.data;
        decodedResult.style.display = "flex";
        copyBtn.style.display = "inline-block";
        
        copyBtn.onclick = () => {
          navigator.clipboard.writeText(code.data);
          alert("Copide");
        };
      } else {
        decodedText.textContent = "";
        copyBtn.style.display = "none";
        decodedResult.textContent = "Not Good";
      }
    };
  };
  reader.readAsDataURL(file);
});
