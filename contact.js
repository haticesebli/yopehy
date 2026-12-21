// Turns the contact form into an email the visitor can send from their own email app.
const form = document.getElementById("contact-form");
// The address is put together here, so it never appears in the page itself.
const inbox = ["hatice.sebli", "gmail.com"].join("@");

function buildEmail() {
  const answers = [...new FormData(form)].filter(([, value]) => value.trim());
  const body = answers.map(([label, value]) => `${label}: ${value.trim()}`).join("\r\n");
  const subject = `Project inquiry from ${document.getElementById("name").value.trim()}`;
  return `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.href = buildEmail();
  document.getElementById("form-note").textContent =
    "Your email app should now be open. If nothing happened, please try again from a device with email set up.";
});
