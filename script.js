const animation = lottie.loadAnimation({
  container: document.getElementById("character"),
  renderer: "svg",
  loop: true,
  autoplay: true,
  path: "character.json"
});

const username = document.getElementById("username");
const password = document.getElementById("password");
const button = document.getElementById("loginBtn");

username.addEventListener("focus", () => {
  animation.setSpeed(1.5);
});

password.addEventListener("focus", () => {
  animation.setSpeed(2);
});

button.addEventListener("click", () => {
  animation.setSpeed(3);
  button.innerText = "Logging in...";
});
