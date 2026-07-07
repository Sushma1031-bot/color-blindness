// ==============================
// Color Vision Deficiency Simulator
// ==============================

const imageInput = document.getElementById("imageInput");
const browseBtn = document.getElementById("browseBtn");
const dropArea = document.getElementById("dropArea");

const filterSelect = document.getElementById("filterSelect");
const downloadBtn = document.getElementById("downloadBtn");
const resetBtn = document.getElementById("resetBtn");

const originalCanvas = document.getElementById("originalCanvas");
const filteredCanvas = document.getElementById("filteredCanvas");

const oCtx = originalCanvas.getContext("2d");
const fCtx = filteredCanvas.getContext("2d");

let uploadedImage = null;

// Browse Button
browseBtn.addEventListener("click", () => {
    imageInput.click();
});

// File Selection
imageInput.addEventListener("change", e => {
    if (e.target.files.length) {
        loadImage(e.target.files[0]);
    }
});

// Drag & Drop
dropArea.addEventListener("dragover", e => {
    e.preventDefault();
    dropArea.style.borderColor = "#00ff99";
});

dropArea.addEventListener("dragleave", () => {
    dropArea.style.borderColor = "rgba(255,255,255,.4)";
});

dropArea.addEventListener("drop", e => {
    e.preventDefault();

    dropArea.style.borderColor = "rgba(255,255,255,.4)";

    const file = e.dataTransfer.files[0];

    if (file && file.type.startsWith("image/")) {
        loadImage(file);
    }
});

// Load Image
function loadImage(file) {

    const reader = new FileReader();

    reader.onload = function (event) {

        uploadedImage = new Image();

        uploadedImage.onload = function () {

            originalCanvas.width = uploadedImage.width;
            originalCanvas.height = uploadedImage.height;

            filteredCanvas.width = uploadedImage.width;
            filteredCanvas.height = uploadedImage.height;

            oCtx.drawImage(uploadedImage, 0, 0);

            applyFilter(filterSelect.value);

        };

        uploadedImage.src = event.target.result;

    };

    reader.readAsDataURL(file);

}

// Filter Change
filterSelect.addEventListener("change", () => {

    if (uploadedImage) {
        applyFilter(filterSelect.value);
    }

});

// Apply Filter
function applyFilter(mode) {

    fCtx.drawImage(uploadedImage, 0, 0);

    const img = fCtx.getImageData(
        0,
        0,
        filteredCanvas.width,
        filteredCanvas.height
    );

    const data = img.data;

    for (let i = 0; i < data.length; i += 4) {

        let r = data[i];
        let g = data[i + 1];
        let b = data[i + 2];

        switch (mode) {

            case "protanopia":

                data[i] = 0.567 * r + 0.433 * g;
                data[i + 1] = 0.558 * r + 0.442 * g;
                data[i + 2] = b;

                break;

            case "deuteranopia":

                data[i] = 0.625 * r + 0.375 * g;
                data[i + 1] = 0.70 * r + 0.30 * g;
                data[i + 2] = b;

                break;

            case "tritanopia":

                data[i] = r;
                data[i + 1] = 0.95 * g + 0.05 * b;
                data[i + 2] = 0.433 * g + 0.567 * b;

                break;

            case "achromatopsia":

                let gray =
                    0.299 * r +
                    0.587 * g +
                    0.114 * b;

                data[i] = gray;
                data[i + 1] = gray;
                data[i + 2] = gray;

                break;

            default:

                break;

        }

    }

    fCtx.putImageData(img, 0, 0);

}

// Download
downloadBtn.addEventListener("click", () => {

    if (!uploadedImage) {

        alert("Please upload an image first.");

        return;

    }

    const link = document.createElement("a");

    link.download = "simulation.png";

    link.href = filteredCanvas.toDataURL();

    link.click();

});

// Reset
resetBtn.addEventListener("click", () => {

    imageInput.value = "";

    uploadedImage = null;

    oCtx.clearRect(
        0,
        0,
        originalCanvas.width,
        originalCanvas.height
    );

    fCtx.clearRect(
        0,
        0,
        filteredCanvas.width,
        filteredCanvas.height
    );

    filterSelect.value = "normal";

});

// Double Click to View Original
originalCanvas.addEventListener("dblclick", () => {

    if (uploadedImage) {

        window.open(uploadedImage.src);

    }

});

// Keyboard Shortcuts
document.addEventListener("keydown", e => {

    if (!uploadedImage) return;

    switch (e.key) {

        case "1":
            filterSelect.value = "normal";
            break;

        case "2":
            filterSelect.value = "protanopia";
            break;

        case "3":
            filterSelect.value = "deuteranopia";
            break;

        case "4":
            filterSelect.value = "tritanopia";
            break;

        case "5":
            filterSelect.value = "achromatopsia";
            break;

        default:
            return;

    }

    applyFilter(filterSelect.value);

});

console.log("✅ Color Vision Deficiency Simulator Loaded");