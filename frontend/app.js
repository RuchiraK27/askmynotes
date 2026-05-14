document.addEventListener("DOMContentLoaded", () => {
  const pdfInput = document.getElementById("pdf-input");
  const uploadStatus = document.getElementById("upload-status");

  pdfInput.addEventListener("change", () => {
    const file = pdfInput.files[0];

    // If no file selected or selection canceled
    if (!file) {
      uploadStatus.textContent = "";
      uploadStatus.className = "";
      return;
    }

    // Show selected file feedback
    uploadStatus.textContent =
      `Selected "${file.name}" (ready to upload)`;

    uploadStatus.className =
      "text-sm text-green-600 mt-2 min-h-[1.25rem]";
  });
});