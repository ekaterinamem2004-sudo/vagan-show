const form = document.getElementById("message-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const description = new FormData(form).get("text").trim();
  const url = new URL(form.action);
  if (description) {
    url.searchParams.set("text", `Здравствуйте, Ваган! ${description}`);
  }

  window.location.assign(url.href);
});
