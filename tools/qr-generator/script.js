/**
 * QR Code Generator – generate and download QR codes.
 * Uses qrcodejs (CDN): https://github.com/davidshimjs/qrcodejs
 */
(function () {
  var input = document.getElementById("qr-input");
  var generateBtn = document.getElementById("qr-generate");
  var downloadBtn = document.getElementById("qr-download");
  var output = document.getElementById("qr-output");
  var container = document.getElementById("qr-container");
  var message = document.getElementById("qr-message");

  var SIZE = 200;
  var qrInstance = null;

  function generate() {
    var text = (input.value || "").trim();
    if (!text) {
      message.textContent = "Enter some text or a URL first.";
      output.hidden = false;
      downloadBtn.disabled = true;
      return;
    }

    if (typeof QRCode === "undefined") {
      message.textContent = "QR code library failed to load.";
      output.hidden = false;
      return;
    }

    container.innerHTML = "";
    qrInstance = new QRCode(container, { text: text, width: SIZE, height: SIZE });

    message.textContent = "Scan with your phone or QR reader.";
    downloadBtn.disabled = false;
    output.hidden = false;
  }

  function download() {
    var canvas = container.querySelector("canvas");
    if (!canvas) return;
    var url = canvas.toDataURL("image/png");
    var a = document.createElement("a");
    a.href = url;
    a.download = "qrcode.png";
    a.click();
  }

  generateBtn.addEventListener("click", generate);
  downloadBtn.addEventListener("click", download);

  // Generate on Enter (Ctrl/Cmd + Enter)
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      generate();
    }
  });
})();
