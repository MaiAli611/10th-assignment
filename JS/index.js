var bookmarkName = document.getElementById("bookmarkName");
var websiteURL = document.getElementById("websiteURL");
var webArray = [];

if (localStorage.getItem("website") != null) {
  webArray = JSON.parse(localStorage.getItem("website"));
  display();
}
// creat
function addWebsite() {
  var website = {
    name: bookmarkName.value,
    url: websiteURL.value,
  };

  webArray.push(website);
  localStorage.setItem("website", JSON.stringify(webArray));
  var nameValid = validationName();
  var urlValid = validationUrl();
  if (nameValid == false || urlValid == false) {
    layer.classList.remove("d-none");
    return;
  }
  clear();
  display();
}
// clear
function clear() {
  bookmarkName.value = "";
  websiteURL.value = "";
}
// display
function display() {
  var displayTable = document.querySelector("tbody");
  displayTable.classList.remove("d-none");
  displayTable.innerHTML = "";
  for (var i = 0; i < webArray.length; i++) {
    displayTable.innerHTML += `<tr>
    <td>${i + 1}</td>
    <td>${webArray[i].name}</td>
    <td><button class="rounded-3 text-white bg-success p-2 "><i class="fa-solid fa-eye"></i><a href="
    ${
      webArray[i].url
    }" class="text-white" target="_blank">Visit</a></button></td>
    <td><button onclick="deleteInfo(${i})" class="rounded-3  bg-danger text-white p-2"><i class="fa-solid fa-trash-can"></i>Delete</button></td>
</tr>`;
  }
}
// delete
function deleteInfo(index) {
  console.log();
  webArray.splice(index, 1);
  display(webArray);
  localStorage.setItem("website", JSON.stringify(webArray));
}

// validation

function validationName() {
  var regex = /^[a-zA-Z0-9]{3,}$/;
  bookmarkName.classList.remove("is-valid", "is-invalid");
  if (regex.test(bookmarkName.value) == true) {
    bookmarkName.classList.add("is-valid");
    return true;
  } else {
    bookmarkName.classList.add("is-invalid");
    return false;
  }
}

function validationUrl() {
  var regexUrl =
    /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)$/;
  websiteURL.classList.remove("is-valid", "is-invalid");
  if (regexUrl.test(websiteURL.value) == true) {
    websiteURL.classList.add("is-valid");
    return true;
  } else {
    websiteURL.classList.add("is-invalid");
    return false;
  }
}

bookmarkName.addEventListener("input", validationName);
websiteURL.addEventListener("input", validationUrl);

var btn = document.querySelector(".closebtn");
var layer = document.querySelector(".layer");

btn.addEventListener("click", function () {
  layer.classList.add("d-none");
});
