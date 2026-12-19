
// ------------------------------------
// 1. GET HTML ELEMENTS
// ------------------------------------

const form = document.querySelector("#signup-form");

const email = document.querySelector("#email");
const country = document.querySelector("#country");
const postalCode = document.querySelector("#postal-code");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");

const formMessage = document.querySelector("#form-message");


// ------------------------------------
// 2. VALIDATION ERROR ELEMENTS
// ------------------------------------

const errorElements = {
    email: document.querySelector("#email-error"),
    country: document.querySelector("#country-error"),
    postalCode: document.querySelector("#postal-error"),
    password: document.querySelector("#password-error"),
    confirmPassword: document.querySelector("#confirm-password-error")
};


// ------------------------------------
// 3. DISPLAY ERROR MESSAGES
// ------------------------------------

function showError(input, errorElement, message) {

    errorElement.textContent = message;

    if (message) {
        input.setAttribute("aria-invalid", "true");
    } else {
        input.setAttribute("aria-invalid", "false");
    }
}


// ------------------------------------
// 4. EMAIL VALIDATION
// ------------------------------------

function validateEmail() {

    email.setCustomValidity("");

    if (email.validity.valueMissing) {
        showError(email, errorElements.email, "Email is required.");
        return false;
    }

    if (email.validity.typeMismatch) {
        showError(email, errorElements.email, "Please enter a valid email address.");
        return false;
    }

    showError(email, errorElements.email, "");
    return true;
}


// ------------------------------------
// 5. COUNTRY VALIDATION
// ------------------------------------

function validateCountry() {

    country.setCustomValidity("");

    if (country.value === "") {
        showError(country, errorElements.country, "Please select your country.");
        return false;
    }

    showError(country, errorElements.country, "");
    return true;
}


// ------------------------------------
// 6. POSTAL CODE VALIDATION
// ------------------------------------

function validatePostalCode() {

    const postalPatterns = {
        india: /^\d{6}$/,
        usa: /^\d{5}(-\d{4})?$/,
        germany: /^\d{5}$/,
        uk: /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i
    };

    postalCode.setCustomValidity("");

    if (postalCode.value.trim() === "") {
        showError(
            postalCode,
            errorElements.postalCode,
            "Postal code is required."
        );
        return false;
    }

    if (country.value === "") {
        showError(
            postalCode,
            errorElements.postalCode,
            "Please select your country first."
        );
        return false;
    }

    const pattern = postalPatterns[country.value];

    if (!pattern.test(postalCode.value.trim())) {
        showError(
            postalCode,
            errorElements.postalCode,
            "Please enter a valid postal code for your selected country."
        );
        return false;
    }

    showError(postalCode, errorElements.postalCode, "");
    return true;
}


// ------------------------------------
// 7. PASSWORD VALIDATION
// ------------------------------------

function validatePassword() {

    password.setCustomValidity("");

    if (password.value === "") {
        showError(
            password,
            errorElements.password,
            "Password is required."
        );
        return false;
    }

    if (password.value.length < 8) {
        showError(
            password,
            errorElements.password,
            "Password must contain at least 8 characters."
        );
        return false;
    }

    const hasUppercase = /[A-Z]/.test(password.value);
    const hasLowercase = /[a-z]/.test(password.value);
    const hasNumber = /\d/.test(password.value);

    if (!hasUppercase || !hasLowercase || !hasNumber) {
        showError(
            password,
            errorElements.password,
            "Include at least one uppercase letter, one lowercase letter and one number."
        );
        return false;
    }

    showError(password, errorElements.password, "");
    return true;
}


// ------------------------------------
// 8. CONFIRM PASSWORD VALIDATION
// ------------------------------------

function validateConfirmPassword() {

    confirmPassword.setCustomValidity("");

    if (confirmPassword.value === "") {
        showError(
            confirmPassword,
            errorElements.confirmPassword,
            "Please confirm your password."
        );
        return false;
    }

    if (confirmPassword.value !== password.value) {
        showError(
            confirmPassword,
            errorElements.confirmPassword,
            "Passwords do not match."
        );
        return false;
    }

    showError(confirmPassword, errorElements.confirmPassword, "");
    return true;
}


// ------------------------------------
// 9. VALIDATE EACH FIELD
// ------------------------------------

function validateField(input) {

    switch (input) {

        case email:
            return validateEmail();

        case country:
            return validateCountry();

        case postalCode:
            return validatePostalCode();

        case password:
            return validatePassword();

        case confirmPassword:
            return validateConfirmPassword();

        default:
            return true;
    }
}


// ------------------------------------
// 10. LIVE VALIDATION
// ------------------------------------

const inputs = [
    email,
    country,
    postalCode,
    password,
    confirmPassword
];

inputs.forEach((input) => {

    // Validate while typing or changing a selection

    input.addEventListener("input", () => {

        validateField(input);

        // Changing the password can affect confirmation validity

        if (input === password && confirmPassword.value !== "") {
            validateConfirmPassword();
        }

        formMessage.textContent = "";
        formMessage.className = "";
    });


    // Validate when the user leaves a field

    input.addEventListener("blur", () => {
        validateField(input);
    });

});


// ------------------------------------
// 11. COUNTRY CHANGE VALIDATION
// ------------------------------------

country.addEventListener("change", () => {

    if (postalCode.value !== "") {
        validatePostalCode();
    }

});


// ------------------------------------
// 12. FORM SUBMISSION
// ------------------------------------

form.addEventListener("submit", (event) => {

    // Stop the browser from submitting the form

    event.preventDefault();

    // Validate every field

    const results = inputs.map((input) => validateField(input));

    // Check whether every field is valid

    const allFieldsValid = results.every((result) => result === true);

    // Also check the browser's constraint validation state

    if (!allFieldsValid || !form.checkValidity()) {

        formMessage.textContent = "Please correct the errors before submitting.";
        formMessage.className = "failure";

        // Find and focus the first invalid field

        const firstInvalidField = inputs.find((input) => !input.validity.valid);

        if (firstInvalidField) {
            firstInvalidField.focus();
        }

        return;
    }

    // If every field is valid

    formMessage.textContent = "🎉 High five! Your form has been submitted successfully!";
    formMessage.className = "success";

});
