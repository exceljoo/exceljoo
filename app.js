const signupBtn = document.querySelector("#signupBtn");
const signinBtn = document.querySelector("#signinBtn");
const nameField = document.querySelector("#namefield");
const title = document.querySelector("#title");

// When "Sign In" is clicked
signinBtn.addEventListener("click", () => {
  nameField.style.maxHeight = "0"; // hide name field
  title.textContent = "Sign In";
  signupBtn.classList.add("disabel");
  signinBtn.classList.remove("disabel");
});

// When "Sign Up" is clicked
signupBtn.addEventListener("click", () => {
  nameField.style.maxHeight = "65px"; // show name field
  title.textContent = "Sign Up";
  signinBtn.classList.add("disabel");
  signupBtn.classList.remove("disabel");
});