const textInput = document.getElementById("textInput");
const generateBtn = document.getElementById("generateBtn");
const qrCode = document.getElementById("qrCode");

generateBtn.addEventListener("click", () => {
  const text = textInput.value.trim();

  if (!text) {
    alert("Please enter text or URL to generate QR code.");
    return;
  }

  // Encode text for URL
  const encodedText = encodeURIComponent(text);

  // Use goqr.me API to generate QR code
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodedText}`;

  qrCode.src = qrUrl;
  qrCode.style.display = "block";
});