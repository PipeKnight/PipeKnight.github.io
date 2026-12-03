(function () {
  "use strict";

  // These are public contact links, not secrets. Encoding only deters simple
  // harvesters that look for clear-text addresses in static pages or source.
  const encoded = {
    email: [49, 61, 53, 48, 40, 51, 102, 48, 41, 44, 61, 47, 53, 50, 109, 101, 101, 101, 28, 59, 49, 61, 53, 48, 114, 63, 51, 49],
    telegram: [52, 40, 40, 44, 47, 102, 115, 115, 40, 114, 49, 57, 115, 12, 53, 44, 57, 23, 50, 53, 59, 52, 40],
  };

  const methods = document.getElementById("contact-methods");
  if (!methods) return;

  methods.querySelectorAll("button[data-contact]").forEach((button) => {
    const kind = button.dataset.contact;
    const endpoint = encoded[kind];
    const output = document.getElementById(button.getAttribute("aria-controls"));
    if (!Array.isArray(endpoint) || !output) return;

    const showLabel = button.textContent;
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      output.replaceChildren();

      if (!open) {
        const address = String.fromCharCode(...endpoint.map((unit) => unit ^ 92));
        const link = document.createElement("a");
        link.href = address;
        link.rel = "nofollow noreferrer";
        link.textContent = kind === "email" ? address.slice(address.indexOf(":") + 1) : address;
        output.append(link);
      }

      output.hidden = open;
      button.setAttribute("aria-expanded", String(!open));
      button.textContent = open ? showLabel : button.dataset.hideLabel;
    });
    button.hidden = false;
  });
  methods.hidden = false;
}());
