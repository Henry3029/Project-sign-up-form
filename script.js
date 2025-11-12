const form = document.getElementById("signup-form");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");
const error = document.getElementById("error");

form.addEventListener("submit", (e) => {
	if (password.value !== confirm.value) {
		e.preventDefault(); // stop form from submitting
		error.textContent = "🤖 password do not match!";
		} else {
			error.textContent = ""; // cleare the error
			alert("👍 form submitted successfully");
			}
	});