document.getElementById('year').textContent = new Date().getFullYear();

function calculateEMI() {
    const amount = Number(document.getElementById("loanAmount").value);
    const rate = Number(document.getElementById("interestRate").value);
    const years = Number(document.getElementById("loanYears").value);
    const error = document.getElementById("emiError");

    if (
        !Number.isFinite(amount) || amount <= 0 ||
        !Number.isFinite(rate) || rate < 0 || rate > 100 ||
        !Number.isFinite(years) || years <= 0 || years > 40
    ) {
        error.textContent = "Enter a loan amount above 0, an interest rate from 0 to 100, and a term from 1 to 40 years.";
        return;
    }

    error.textContent = "";

    const months = years * 12;
    const monthlyRate = rate / 1200;

    let emi;

    if (monthlyRate === 0) {
        emi = amount / months;
    } else {
        emi = amount * monthlyRate *
            Math.pow(1 + monthlyRate, months) /
            (Math.pow(1 + monthlyRate, months) - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;

    const formatINR = value =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(value);

    document.getElementById("emiValue").textContent = formatINR(emi);
    document.getElementById("interestValue").textContent = formatINR(totalInterest);
    document.getElementById("totalValue").textContent = formatINR(totalPayment);
}

["loanAmount", "interestRate", "loanYears"].forEach(id => {
    document.getElementById(id).addEventListener("input", calculateEMI);
});

calculateEMI();

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("site-nav");

function closeMenu() {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
}

menuToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.textContent = open ? "Close" : "Menu";
});

siteNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

document.querySelectorAll(".faq-item").forEach(item => {
    item.addEventListener("toggle", () => {
        if (!item.open) return;
        document.querySelectorAll(".faq-item").forEach(other => {
            if (other !== item) other.open = false;
        });
    });
});

const enquiryForm = document.getElementById("enquiryForm");
const enquiryError = document.getElementById("enquiryError");
const enquirySuccess = document.getElementById("enquirySuccess");

enquiryForm.addEventListener("submit", event => {
    event.preventDefault();
    enquirySuccess.hidden = true;
    enquirySuccess.textContent = "";

    const name = document.getElementById("enquiryName").value.trim();
    const phone = document.getElementById("enquiryPhone").value.trim();
    const email = document.getElementById("enquiryEmail").value.trim();
    const service = document.getElementById("enquiryService").value;
    const message = document.getElementById("enquiryMessage").value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneOk = /^[+0-9][0-9\s()-]{7,18}$/.test(phone);

    if (!name || !phoneOk || !emailOk || !service || message.length < 10) {
        enquiryError.textContent = "Please add your name, a valid phone number and email, choose a service, and write a message of at least 10 characters.";
        return;
    }

    enquiryError.textContent = "";

    const details = [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Service: ${service}`,
        `Message: ${message}`
    ].join("\n");

    const mailto = `mailto:himfinaceandservices@gmail.com?subject=${encodeURIComponent("Website enquiry — " + service)}&body=${encodeURIComponent(details)}`;
    window.location.href = mailto;

    enquirySuccess.hidden = false;
    enquirySuccess.textContent = "Your email app should open with this enquiry. If it does not, call +91 9974979461 or message us on WhatsApp.";
    enquiryForm.reset();
});
