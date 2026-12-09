/* ==========================================================================
   MSEVENTY-SIX Travel and Tours Limited — Minimal Client Script
   Handles: Mobile Menu, Dynamic Year, Pre-filled WhatsApp Links & Contact Form
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "2348035894063";
  const COMPANY_EMAIL = "mseventysix753@gmail.com";

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  // 2. Dynamic Copyright Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 3. Service-Specific WhatsApp Inquiry Links
  document.querySelectorAll("[data-wa-service]").forEach(function (btn) {
    const serviceName = btn.getAttribute("data-wa-service");
    const msg =
      "Hello MSEVENTY-SIX Travel and Tours Limited, I would like to make an inquiry regarding " +
      serviceName +
      ".";
    btn.setAttribute(
      "href",
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg)
    );
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
  });

  // 4. Static Contact Form Handler (Formspree / Web3Forms + Mailto/WhatsApp Fallback)
  const contactForm = document.getElementById("inquiryForm");
  const formStatus = document.getElementById("formStatus");
  const whatsappSendBtn = document.getElementById("sendViaWhatsapp");

  function collectFormData() {
    return {
      name: (document.getElementById("fullName")?.value || "").trim(),
      phone: (document.getElementById("phone")?.value || "").trim(),
      email: (document.getElementById("email")?.value || "").trim(),
      service: (document.getElementById("service")?.value || "").trim(),
      message: (document.getElementById("message")?.value || "").trim(),
    };
  }

  if (whatsappSendBtn) {
    whatsappSendBtn.addEventListener("click", function () {
      const data = collectFormData();
      const text = [
        "Hello MSEVENTY-SIX Travel and Tours Limited,",
        data.name ? "Name: " + data.name : "",
        data.phone ? "Phone: " + data.phone : "",
        data.service ? "Service: " + data.service : "",
        data.message ? "Details: " + data.message : "I would like to make a travel inquiry.",
      ]
        .filter(Boolean)
        .join("\n");

      window.open(
        "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text),
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      const data = collectFormData();

      if (!data.name || !data.phone || !data.message) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please fill in your name, phone number, and inquiry details.";
        return;
      }

      const endpoint = contactForm.getAttribute("action") || "";

      // If Formspree/Web3Forms endpoint is not yet replaced, open pre-filled email client cleanly
      if (!endpoint || endpoint.includes("YOUR_FORM_ID")) {
        const subject = "Website Inquiry: " + (data.service || "General Travel") + " - " + data.name;
        const body =
          "Full Name: " + data.name + "\n" +
          "Phone / WhatsApp: " + data.phone + "\n" +
          "Email: " + (data.email || "Not provided") + "\n" +
          "Service Required: " + data.service + "\n\n" +
          "Message:\n" + data.message;

        window.location.href =
          "mailto:" + COMPANY_EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);

        formStatus.className = "form-status success";
        formStatus.textContent =
          "Opening your email app to send your inquiry directly to " + COMPANY_EMAIL + ".";
        return;
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          formStatus.className = "form-status success";
          formStatus.textContent =
            "Thank you! Your inquiry has been sent to MSEVENTY-SIX Travel and Tours Limited. Our team will respond shortly.";
          contactForm.reset();
        } else {
          throw new Error("Submission failed");
        }
      } catch (err) {
        formStatus.className = "form-status error";
        formStatus.textContent =
          "Could not submit online right now. Please click 'Send via WhatsApp' or call 08035894063.";
      }
    });
  }
})();
