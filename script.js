// Fill in your real contact details here. Anything left empty is hidden,
// so the page never shows a broken button.
const CONTACT = {
  whatsapp: "", // digits only with country code, e.g. "919876543210"
  phone: "",    // e.g. "+919876543210"
  email: ""     // e.g. "you@example.com"
};

(function () {
  var strip = document.getElementById("strip-links");
  var links = document.getElementById("contact-links");

  function add(label, href, ghost) {
    var a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    if (/^https?:/.test(href)) a.rel = "noopener";

    var s = a.cloneNode(true);
    strip.appendChild(s);

    a.className = ghost ? "btn ghost" : "btn";
    links.insertBefore(a, links.lastElementChild);
  }

  if (CONTACT.whatsapp) {
    add("WhatsApp", "https://wa.me/" + CONTACT.whatsapp.replace(/\D/g, ""));
  }
  if (CONTACT.phone) {
    add("Call " + CONTACT.phone, "tel:" + CONTACT.phone.replace(/\s/g, ""), true);
  }
  if (CONTACT.email) {
    add("Email", "mailto:" + CONTACT.email, true);
  }

  // Until contact details are added, the strip points to the agency site.
  if (!strip.children.length) {
    var a = document.createElement("a");
    a.href = "https://gursevakdigital.com";
    a.rel = "noopener";
    a.textContent = "gursevakdigital.com";
    strip.appendChild(a);
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
