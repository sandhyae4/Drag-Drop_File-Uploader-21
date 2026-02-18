const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");
const uploadBtn = document.getElementById("uploadBtn");

let filesArray = [];
let uploadedFiles = [];

dropArea.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", function () {
    handleFiles(this.files);
});

dropArea.addEventListener("dragover", function (e) {
    e.preventDefault();
    dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", function () {
    dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", function (e) {
    e.preventDefault();
    dropArea.classList.remove("dragover");
    handleFiles(e.dataTransfer.files);
});

function handleFiles(files) {
    for (let file of files) {
        filesArray.push(file);
    }
    displaySelectedFiles();
}

function displaySelectedFiles() {
    fileList.innerHTML = "<h4>Selected Files:</h4>";

    filesArray.forEach((file, index) => {
        const div = document.createElement("div");
        div.className = "file-item selected-file";

        div.innerHTML = `
            <span>${file.name} (${(file.size / 1024).toFixed(2)} KB)</span>
            <button class="delete-btn" onclick="removeSelected(${index})">X</button>
        `;

        fileList.appendChild(div);
    });
}

function removeSelected(index) {
    filesArray.splice(index, 1);
    displaySelectedFiles();
}

uploadBtn.addEventListener("click", function () {
    if (filesArray.length === 0) {
        alert("No files selected!");
        return;
    }

    uploadedFiles = uploadedFiles.concat(filesArray);
    filesArray = [];
    fileList.innerHTML = "";
    showUploadedFiles();
});

function showUploadedFiles() {

    let uploadedSection = document.getElementById("uploadedSection");

    if (!uploadedSection) {
        uploadedSection = document.createElement("div");
        uploadedSection.id = "uploadedSection";
        uploadedSection.style.marginTop = "20px";
        document.querySelector(".upload-container").appendChild(uploadedSection);
    }

    uploadedSection.innerHTML = "<h4>Uploaded Files:</h4>";

    uploadedFiles.forEach((file, index) => {
        const div = document.createElement("div");
        div.className = "file-item uploaded-file";

        div.innerHTML = `
            <span>${file.name} (${(file.size / 1024).toFixed(2)} KB)</span>
            <button class="delete-btn" onclick="removeUploaded(${index})">Delete</button>
        `;

        uploadedSection.appendChild(div);
    });
}

function removeUploaded(index) {
    uploadedFiles.splice(index, 1);
    showUploadedFiles();
}