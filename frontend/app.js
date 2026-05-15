  document.addEventListener("DOMContentLoaded", () => {
  const question   = document.querySelector("#question");
  const askBtn     = document.querySelector("#ask-btn");
  const status     = document.querySelector("#status");
  const answer     = document.querySelector("#answer");
  const answerText = document.querySelector("#answer-text");
  const typePill   = document.querySelector("#type-pill");
  const toolPill   = document.querySelector("#tool-pill");
} 
 //upload file code
 const pdfInput = document.querySelector("#pdf-input");
 const uploadStatus = document.querySelector("#upload-status");

 pdfInput.addEventListener("change", handleUpload);
 
   const file = pdfInput.files[0];
DOMContentLoaded", () => {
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
