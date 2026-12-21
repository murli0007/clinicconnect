/* ============================================================================
   ClinicConnect — Interactive Frontend Script
   ----------------------------------------------------------------------------
   Features:
   - Sticky navbar shadow, active link scrollspy & mobile menu auto-close
   - Smooth scroll & pre-selection from Service / Doctor booking buttons
   - Client-side appointment intake form validation (no past dates, Sunday
     check, email & phone validation, live character counter, error summary)
   - Honest request-received summary card with reference ID (no false booking)
   - Scroll reveal animations & scroll-to-top button
   - Demo toast feedback for sample social media icons
============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* -------------------------------------------------------------------------
     HOW TO UPDATE: DOCTOR ↔ DEPARTMENT MAPPING
     Keep these values matched with the <option> tags in index.html.
  ------------------------------------------------------------------------- */
  const DOCTOR_TO_DEPARTMENT = {
    "Dr. Ananya Sharma": "Cardiology",
    "Dr. Rohan Mehta": "General Consultation",
    "Dr. Priya Nair": "Pediatrics",
  };

  // DOM Elements
  const siteHeader = document.getElementById("siteHeader");
  const primaryNavMenu = document.getElementById("primaryNavMenu");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navToggler = document.querySelector(".navbar-toggler");
  const iconOpen = document.querySelector(".toggler-icon-open");
  const iconClose = document.querySelector(".toggler-icon-close");
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const clinicToast = document.getElementById("clinicToast");
  const currentYearEl = document.getElementById("currentYear");

  // Booking Form Elements
  const bookingShell = document.getElementById("bookingShell");
  const appointmentForm = document.getElementById("appointmentForm");
  const formErrorBanner = document.getElementById("formErrorBanner");
  const formErrorBannerText = document.getElementById("formErrorBannerText");
  const formSuccessCard = document.getElementById("formSuccessCard");
  const submitAnotherBtn = document.getElementById("submitAnotherBtn");

  const patientName = document.getElementById("patientName");
  const patientEmail = document.getElementById("patientEmail");
  const patientPhone = document.getElementById("patientPhone");
  const department = document.getElementById("department");
  const preferredDoctor = document.getElementById("preferredDoctor");
  const appointmentDate = document.getElementById("appointmentDate");
  const appointmentTime = document.getElementById("appointmentTime");
  const patientMessage = document.getElementById("patientMessage");
  const messageCharCount = document.getElementById("messageCharCount");
  const doctorHelperText = document.getElementById("doctorHelperText");

  let toastTimeout = null;

  // Set current year in footer automatically
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  /* -------------------------------------------------------------------------
     HELPER: Toast Notification
  ------------------------------------------------------------------------- */
  function showToast(message) {
    if (!clinicToast) return;
    clinicToast.textContent = message;
    clinicToast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      clinicToast.classList.remove("show");
    }, 3400);
  }

  /* -------------------------------------------------------------------------
     HELPER: Format Date as YYYY-MM-DD in Local Timezone
  ------------------------------------------------------------------------- */
  function getTodayLocalISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-").map(Number);
    const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
    return localDate.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function parseLocalDate(isoDate) {
    if (!isoDate) return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]) - 1;
    const day = Number(match[3]);
    const date = new Date(year, month, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  }

  // Prevent selecting past dates via native date picker min attribute
  if (appointmentDate) {
    appointmentDate.setAttribute("min", getTodayLocalISO());
  }

  /* -------------------------------------------------------------------------
     1. NAVBAR: Sticky Shadow, Mobile Menu Toggle Icon & Auto-Close
  ------------------------------------------------------------------------- */
  function syncScrollUI() {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", y > 24);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("visible", y > 420);
    }
  }

  window.addEventListener("scroll", syncScrollUI, { passive: true });
  syncScrollUI();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (primaryNavMenu && iconOpen && iconClose) {
    primaryNavMenu.addEventListener("show.bs.collapse", () => {
      iconOpen.classList.add("d-none");
      iconClose.classList.remove("d-none");
    });
    primaryNavMenu.addEventListener("hide.bs.collapse", () => {
      iconOpen.classList.remove("d-none");
      iconClose.classList.add("d-none");
    });

    // Close mobile menu when any link/button inside it is clicked
    primaryNavMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (primaryNavMenu.classList.contains("show") && window.bootstrap) {
          const instance = window.bootstrap.Collapse.getOrCreateInstance(primaryNavMenu);
          instance.hide();
        }
      });
    });
  }

  // Keep aria-expanded visually synced if user resizes back to desktop
  if (navToggler) {
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 992 && iconOpen && iconClose) {
        iconOpen.classList.remove("d-none");
        iconClose.classList.add("d-none");
      }
    });
  }

  /* -------------------------------------------------------------------------
     2. ACTIVE NAV LINK HIGHLIGHTING (SCROLLSPY)
  ------------------------------------------------------------------------- */
  const trackedSections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const target = link.getAttribute("href");
              link.classList.toggle("active", target === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    trackedSections.forEach((section) => navObserver.observe(section));
  }

  /* -------------------------------------------------------------------------
     3. SCROLL REVEAL ANIMATIONS
  ------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* -------------------------------------------------------------------------
     4. SERVICE & DOCTOR PRE-FILL BUTTONS
  ------------------------------------------------------------------------- */
  function jumpToBooking({ service = "", doctor = "" }) {
    // If success card is currently open, restore the form for a new request
    if (formSuccessCard && !formSuccessCard.classList.contains("d-none")) {
      resetFormView();
    }

    if (service && department) {
      department.value = service;
      clearFieldError(department);
    }

    if (doctor && preferredDoctor) {
      preferredDoctor.value = doctor;
      clearFieldError(preferredDoctor);
    } else if (service && preferredDoctor) {
      // Auto-suggest matching named doctor or fallback to Any Available Specialist
      const matchedDoctor = Object.keys(DOCTOR_TO_DEPARTMENT).find(
        (docName) => DOCTOR_TO_DEPARTMENT[docName] === service
      );
      preferredDoctor.value = matchedDoctor || "Any Available Specialist";
      clearFieldError(preferredDoctor);
    }

    updateDoctorHelper();

    const bookingSection = document.getElementById("book-appointment");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (bookingShell) {
      bookingShell.classList.remove("highlight-pulse");
      void bookingShell.offsetWidth; // trigger reflow to restart highlight
      bookingShell.classList.add("highlight-pulse");
      setTimeout(() => bookingShell.classList.remove("highlight-pulse"), 1800);
    }

    const label = doctor ? `${doctor} (${service})` : service;
    if (label) {
      showToast(`Selected ${label} in the appointment request form.`);
    }

    if (patientName && !patientName.value.trim()) {
      setTimeout(() => patientName.focus({ preventScroll: true }), 550);
    }
  }

  document.querySelectorAll("[data-book-service], [data-book-doctor]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const service = btn.getAttribute("data-book-service") || "";
      const doctor = btn.getAttribute("data-book-doctor") || "";
      jumpToBooking({ service, doctor });
    });
  });

  /* -------------------------------------------------------------------------
     5. SMART DOCTOR ↔ DEPARTMENT SYNC & MESSAGE COUNTER
  ------------------------------------------------------------------------- */
  function updateDoctorHelper() {
    if (!doctorHelperText || !preferredDoctor || !department) return;
    const selectedDoc = preferredDoctor.value;
    if (selectedDoc && DOCTOR_TO_DEPARTMENT[selectedDoc]) {
      doctorHelperText.textContent = `${selectedDoc} consults in ${DOCTOR_TO_DEPARTMENT[selectedDoc]}.`;
    } else if (selectedDoc === "Any Available Specialist" && department.value) {
      doctorHelperText.textContent = `We will assign the earliest available ${department.value} specialist.`;
    } else {
      doctorHelperText.textContent =
        "Tip: Selecting a named doctor automatically aligns the department.";
    }
  }

  if (preferredDoctor) {
    preferredDoctor.addEventListener("change", () => {
      const mappedDept = DOCTOR_TO_DEPARTMENT[preferredDoctor.value];
      if (mappedDept && department) {
        department.value = mappedDept;
        clearFieldError(department);
      }
      updateDoctorHelper();
      validateField(preferredDoctor);
    });
  }

  if (department) {
    department.addEventListener("change", () => {
      const selectedDept = department.value;
      const currentDoc = preferredDoctor ? preferredDoctor.value : "";
      if (
        currentDoc &&
        DOCTOR_TO_DEPARTMENT[currentDoc] &&
        DOCTOR_TO_DEPARTMENT[currentDoc] !== selectedDept
      ) {
        preferredDoctor.value = "Any Available Specialist";
        showToast(
          `Doctor updated to Any Available Specialist for ${selectedDept}.`
        );
      }
      updateDoctorHelper();
      validateField(department);
    });
  }

  if (patientMessage && messageCharCount) {
    patientMessage.addEventListener("input", () => {
      const len = patientMessage.value.length;
      messageCharCount.textContent = `${len} / 500`;
      validateField(patientMessage);
    });
  }

  /* -------------------------------------------------------------------------
     6. APPOINTMENT FORM VALIDATION
  ------------------------------------------------------------------------- */
  function setFieldError(field, message) {
    if (!field) return;
    field.classList.add("is-invalid");
    field.classList.remove("is-valid");
    const errEl = document.getElementById(`${field.id}Error`);
    if (errEl && message) {
      errEl.textContent = message;
    }
  }

  function clearFieldError(field) {
    if (!field) return;
    field.classList.remove("is-invalid");
  }

  function validateField(field) {
    if (!field) return true;
    const value = field.value.trim();

    switch (field.id) {
      case "patientName": {
        if (!value) {
          setFieldError(field, "Patient full name is required.");
          return false;
        }
        if (value.length < 2) {
          setFieldError(field, "Please enter at least 2 characters for the name.");
          return false;
        }
        if (!/^[A-Za-zÀ-ÿ\s.'-]+$/.test(value)) {
          setFieldError(field, "Name should contain letters, spaces, apostrophes, or hyphens only.");
          return false;
        }
        break;
      }

      case "patientEmail": {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
        if (!value) {
          setFieldError(field, "Email address is required.");
          return false;
        }
        if (!emailRegex.test(value)) {
          setFieldError(field, "Please enter a valid email address (e.g., name@example.com).");
          return false;
        }
        break;
      }

      case "patientPhone": {
        if (!value) {
          setFieldError(field, "Phone number is required.");
          return false;
        }
        const digitsOnly = value.replace(/\D/g, "");
        if (!/^[+\d\s().-]+$/.test(value) || digitsOnly.length < 10 || digitsOnly.length > 15) {
          setFieldError(field, "Please enter a valid phone number containing 10 to 15 digits.");
          return false;
        }
        break;
      }

      case "department": {
        if (!value) {
          setFieldError(field, "Please select a medical department.");
          return false;
        }
        break;
      }

      case "preferredDoctor": {
        if (!value) {
          setFieldError(field, "Please choose a preferred doctor or “Any Available Specialist”.");
          return false;
        }
        break;
      }

      case "appointmentDate": {
        if (!value) {
          setFieldError(field, "Please choose a preferred appointment date.");
          return false;
        }
        const picked = parseLocalDate(value);
        const today = parseLocalDate(getTodayLocalISO());
        if (!picked) {
          setFieldError(field, "Please enter a valid calendar date.");
          return false;
        }
        if (picked < today) {
          setFieldError(field, "Past dates are not available. Please choose today or a future date.");
          return false;
        }
        if (picked.getDay() === 0) {
          setFieldError(field, "Our clinic is closed on Sundays. Please choose Monday to Saturday.");
          return false;
        }
        break;
      }

      case "appointmentTime": {
        if (!value) {
          setFieldError(field, "Please select a preferred time slot.");
          return false;
        }
        const pickedDate = parseLocalDate(appointmentDate ? appointmentDate.value : "");
        if (pickedDate && pickedDate.getDay() === 6 && value === "07:00 PM") {
          setFieldError(field, "Saturday clinic hours end at 5:00 PM. Please select an earlier slot.");
          return false;
        }
        break;
      }

      case "patientMessage": {
        if (field.value.length > 500) {
          setFieldError(field, "Message cannot exceed 500 characters.");
          return false;
        }
        break;
      }

      default:
        break;
    }

    clearFieldError(field);
    return true;
  }

  const formFields = [
    patientName,
    patientEmail,
    patientPhone,
    department,
    preferredDoctor,
    appointmentDate,
    appointmentTime,
    patientMessage,
  ].filter(Boolean);

  // Live validation after blur / change
  formFields.forEach((field) => {
    const eventType = field.tagName === "SELECT" || field.type === "date" ? "change" : "blur";
    field.addEventListener(eventType, () => {
      validateField(field);
      // Re-check time slot when date changes (Saturday 7 PM check)
      if (field === appointmentDate && appointmentTime && appointmentTime.value) {
        validateField(appointmentTime);
      }
      if (formErrorBanner && !formErrorBanner.classList.contains("d-none")) {
        const stillInvalid = formFields.some((f) => f.classList.contains("is-invalid"));
        if (!stillInvalid) {
          formErrorBanner.classList.add("d-none");
        }
      }
    });

    field.addEventListener("input", () => {
      if (field.classList.contains("is-invalid")) {
        validateField(field);
      }
    });
  });

  function generateReferenceId() {
    const year = new Date().getFullYear();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    return `CC-${year}-${randomCode}`;
  }

  function resetFormView() {
    if (!appointmentForm || !formSuccessCard) return;
    appointmentForm.reset();
    if (messageCharCount) messageCharCount.textContent = "0 / 500";
    if (appointmentDate) appointmentDate.setAttribute("min", getTodayLocalISO());
    formFields.forEach((f) => clearFieldError(f));
    if (formErrorBanner) formErrorBanner.classList.add("d-none");
    formSuccessCard.classList.add("d-none");
    appointmentForm.classList.remove("d-none");
    updateDoctorHelper();
  }

  if (appointmentForm) {
    appointmentForm.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      let invalidCount = 0;

      formFields.forEach((field) => {
        const isValid = validateField(field);
        if (!isValid) {
          invalidCount += 1;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (invalidCount > 0) {
        if (formErrorBanner && formErrorBannerText) {
          formErrorBannerText.textContent =
            invalidCount === 1
              ? "Please correct 1 highlighted field before submitting your request."
              : `Please correct the ${invalidCount} highlighted fields before submitting your request.`;
          formErrorBanner.classList.remove("d-none");
        }
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      // Valid submission — populate honest Request Received card
      if (formErrorBanner) formErrorBanner.classList.add("d-none");

      const refId = generateReferenceId();
      document.getElementById("summaryRefId").textContent = refId;
      document.getElementById("summaryName").textContent = patientName.value.trim();
      document.getElementById("summaryDept").textContent = department.value;
      document.getElementById("summaryDoctor").textContent = preferredDoctor.value;
      document.getElementById("summarySlot").textContent = `${formatDisplayDate(
        appointmentDate.value
      )} at ${appointmentTime.value}`;
      document.getElementById("summaryEmail").textContent = patientEmail.value.trim();
      document.getElementById("summaryPhone").textContent = patientPhone.value.trim();

      appointmentForm.classList.add("d-none");
      formSuccessCard.classList.remove("d-none");
      formSuccessCard.focus();
      formSuccessCard.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast(`Intake request ${refId} submitted (pending clinic confirmation).`);
    });
  }

  if (submitAnotherBtn) {
    submitAnotherBtn.addEventListener("click", () => {
      resetFormView();
      if (patientName) patientName.focus();
    });
  }

  /* -------------------------------------------------------------------------
     7. DEMO SOCIAL MEDIA BUTTON FEEDBACK
     HOW TO UPDATE: Replace these <button> elements in index.html with real
     <a href="https://..."> links once your clinic social profiles are live.
  ------------------------------------------------------------------------- */
  document.querySelectorAll(".social-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const platform = btn.getAttribute("data-social") || "social media";
      showToast(`Sample ${platform} icon — link your clinic's ${platform} profile here.`);
    });
  });
});
