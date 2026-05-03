function validateForm() {

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let gender = document.querySelector('input[name="gender"]:checked');
  let skills = document.querySelectorAll('input[name="skills[]"]:checked');
  let message = document.getElementById("message").value;

  if (name === "") {
    alert("Please enter your name");
    return false;
  }

  if (email === "") {
    alert("Please enter your email");
    return false;
  }

  if (!gender) {
    alert("Please select gender");
    return false;
  }

  if (skills.length === 0) {
    alert("Select at least one skill");
    return false;
  }

  if (message === "") {
    alert("Enter your message");
    return false;
  }

  return true;
}

function showMessage() {
  alert("Welcome to my portfolio!");
}

function changeText() {
  document.getElementById("text").innerHTML = "Text changed!";
}