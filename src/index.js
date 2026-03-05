import "./styles.css";
import ISOCountries from "./countries.json";
import postalCodes from "postal-codes-js";

const emailInput = document.getElementById("email-input");
const emailError = document.getElementById("email-error");
const countryInput = document.getElementById("country-input");
const countryError = document.getElementById("country-error");
const countryInputDatalist = document.getElementById("countries");
const postalInput = document.getElementById("postal-code-input");
const postalError = document.getElementById("postal-error");
const pwInput = document.getElementById("password-input");
const pwError = document.getElementById("pw-error");
const pwConfirm = document.getElementById("password-confirmation");
const pwConfirmError = document.getElementById("pw-confirm-error");
const submitBtn = document.getElementById("btn");

var EMAIL_REGEX =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

var passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;

let countryISOCode = "";

//add all country options
for (const [key, value] of Object.entries(ISOCountries)) {
  const option = document.createElement("option");
  option.value = value;
  option.setAttribute("id", key);
  countryInputDatalist.appendChild(option);
}

function emailValidator() {
  if (EMAIL_REGEX.test(emailInput.value)) {
    emailInput.setCustomValidity("");
    emailError.textContent = "";
  } else if (emailInput.value == "") {
    emailInput.setCustomValidity("Empty Field");
    emailError.textContent = "";
  } else {
    emailInput.setCustomValidity("Please enter a valid email!");
    emailError.textContent = "Invalid email";
  }
}

function countryValidator() {
  if (Object.values(ISOCountries).includes(countryInput.value)) {
    countryInput.setCustomValidity("");
    countryError.textContent = "";

    postalInput.parentElement.hidden = false;

    for (const [key, value] of Object.entries(ISOCountries)) {
      if (value == countryInput.value) {
        countryISOCode = key;
      }
    }
  } else if (countryInput.value == "") {
    countryInput.setCustomValidity("Empty Field");
    countryError.textContent = "";
    postalInput.parentElement.hidden = true;
  } else {
    countryInput.setCustomValidity("Please enter a valid country!");
    countryError.textContent = "invalid";

    postalInput.parentElement.hidden = true;
  }
}

function postalInputValidator() {
  const output = postalCodes.validate(countryISOCode, postalInput.value);
  if (output == true) {
    postalError.textContent = "";
    postalInput.setCustomValidity("");
  } else if (output == "Missing postal code.") {
    postalInput.setCustomValidity("Empty Field");
    postalError.textContent = "";
  } else {
    postalError.textContent = "invalid";
    postalInput.setCustomValidity("Please enter a valid postal code!");
  }
}

function pwValidator() {
  if (passwordRegex.test(pwInput.value)) {
    pwError.textContent = "";
    pwInput.setCustomValidity("");

    pwConfirm.parentElement.hidden = false;
  } else if (pwInput.value == "") {
    pwInput.setCustomValidity("Empty Field");
    pwError.textContent = "";
    pwConfirm.parentElement.hidden = true;
  } else {
    pwError.textContent = "Please use a strong password!";
    pwInput.setCustomValidity("Password is not strong enough!");

    pwConfirm.parentElement.hidden = true;
  }
}

function pwConfirmValidator() {
  if (pwConfirm.value == pwInput.value && pwConfirm.value != "") {
    pwConfirmError.textContent = "";
    pwConfirm.setCustomValidity("");
  } else if (pwConfirm.value == "") {
    pwConfirmError.textContent = "";
    pwConfirm.setCustomValidity("Empty Field");
  } else {
    pwConfirmError.textContent = "Password must match!";
    pwConfirm.setCustomValidity("Password must match!");
  }
}

function validateAll(){
emailValidator();
countryValidator();
postalInputValidator();
pwValidator();
pwConfirmValidator();

return {"email": emailInput.reportValidity(), "country": countryInput.reportValidity(), "postal" : postalInput.reportValidity(), "pw": pwInput.reportValidity(), "pwConfirm": pwConfirm.reportValidity()}
}

emailInput.addEventListener("input", () => emailValidator());
emailInput.addEventListener("blur", () => emailValidator());

countryInput.addEventListener("input", () => countryValidator());
countryInput.addEventListener("blur", () => countryValidator());

postalInput.addEventListener("input", () => postalInputValidator());
postalInput.addEventListener("blur", () => postalInputValidator());

pwInput.addEventListener("input", () => pwValidator());
pwInput.addEventListener("blur", () => pwValidator());

pwConfirm.addEventListener("input", () => pwConfirmValidator());
pwConfirm.addEventListener("blur", () => pwConfirmValidator());

submitBtn.addEventListener("click", () => {
  const validStates = validateAll()
  if (Object.values(validStates).includes(false)){
    alert("Please fill in all fields with valid inputs!")
  }else{
    alert("High Five! :)")
  }
});

validateAll()
