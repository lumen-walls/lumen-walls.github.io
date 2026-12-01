(function () {
  var form = document.querySelector("form.contact");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = (form.querySelector("[name=name]") || {}).value || "";
    var email = (form.querySelector("[name=email]") || {}).value || "";
    var message = (form.querySelector("[name=message]") || {}).value || "";
    var to = form.getAttribute("data-mailto") || "";
    if (!to) {
      var note = document.getElementById("contact-note");
      if (note) {
        note.hidden = false;
        note.textContent = "A contact email has not been added yet. Please check back shortly.";
      }
      return;
    }
    var subject = encodeURIComponent("Lumen Walls message from " + name);
    var body = encodeURIComponent("From: " + name + " <" + email + ">\n\n" + message);
    window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
  });
})();
