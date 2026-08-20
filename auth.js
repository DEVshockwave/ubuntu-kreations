// _____________input__validation___________________
const userData = JSON.parse(localStorage.getItem('personalData')) || []
let isUserLoggedIn = false;
const loggedInPage = document.querySelector('.loggedInPage')

if (userData.length>0) {
  console.log(userData)
  isUserLoggedIn = true;
  console.log(isUserLoggedIn)
  setTimeout(()=>{
    if(loggedInPage){
      loggedInPage.classList.add('Open')
      redirectTimer()
    }
  }, 2000)
}

function redirectTimer(){
  const currentTimeEl = document.querySelector('.currentTimeEl')
  let startTime = 5;
  const timerIntervalId = setInterval(()=>{
    startTime = startTime - 1;
    currentTimeEl.textContent = startTime;
    if (startTime === 0) {
      clearInterval(timerIntervalId)
      window.location.href ='products.html';
    } 
  }, 1000)
}

const form = document.querySelector('.form_page');
const emailInput = document.getElementById('emailInput');

// Simple regex for real email pattern verification
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Reusable validation helper function (Traditional Style)
function validateField(inputEl, errorUIEl, isValidCondition) {
  // Execute the validation test passed into this function
  const isValid = isValidCondition();
  
  if (!isValid) {
    inputEl.style.outlineColor = 'red';
    errorUIEl.classList.add('Open');
  } else {
    inputEl.style.outlineColor = 'blue';
    errorUIEl.classList.remove('Open');
  }
  
  return isValid;
}

if (emailInput){
// Real-time Email validation (Traditional Style)
emailInput.addEventListener('input', function() {
  const emailErrorUI = document.querySelector('.email_error_ui');
  
  validateField(emailInput, emailErrorUI, function() {
    const val = emailInput.value.trim();
    return emailRegex.test(val) && val.length >= 7;
  });
});
}

if (form){
form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Use FormData to collect values easily
  const formData = new FormData(form);
  
  // DOM Elements for validation UI
  const fNameIn = document.getElementById('nameInput');
  const lNameIn = document.getElementById('nameInput2');
  const cityInput = document.getElementById('cityInput');
  const stateInput = document.getElementById('SO_Input');
  const agreeCheck = document.getElementById('agreeButton');

  // Error UI Elements
  const fNameErrorUI = document.querySelector('.f_name_error_ui');
  const lNameErrorUI = document.querySelector('.l_name_error_ui');
  const emailErrorUI = document.querySelector('.email_error_ui');
  const cityErrorUI = document.querySelector('.city_error_ui');
  const stateErrorUI = document.querySelector('.state_error_ui');

  // Track validity across all fields using traditional anonymous functions
  const isFNameValid = validateField(fNameIn, fNameErrorUI, function() {
    return fNameIn.value.trim().length >= 2;
  });

  const isLNameValid = validateField(lNameIn, lNameErrorUI, function() {
    return lNameIn.value.trim().length >= 2;
  });

  const isEmailValid = validateField(emailInput, emailErrorUI, function() {
    const val = emailInput.value.trim();
    return emailRegex.test(val) && val.length >= 7;
  });

  const isCityValid = validateField(cityInput, cityErrorUI, function() {
    return cityInput.value.trim().length > 0;
  });

  const isStateValid = validateField(stateInput, stateErrorUI, function() {
    return stateInput.value.trim().length > 0;
  });
  
  // Checkbox validation
  let isCheckboxValid = agreeCheck.checked;
  if (!isCheckboxValid) {
    agreeCheck.style.outline = '2px solid red';
  } else {
    agreeCheck.style.outline = 'none';
  }

  // Combine flags to check total validity
  const isFormGood = isFNameValid && isLNameValid && isEmailValid && isCityValid && isStateValid && isCheckboxValid;

  if (isFormGood) {
    // loop to log structured data from FormData
    const formDataObject = Object.fromEntries(formData);
      console.log(formDataObject)
      userData.push(formDataObject)
      localStorage.setItem('personalData', JSON.stringify(userData))
      localStorage.setItem('currentUser', JSON.stringify(formDataObject))
      window.open('products.html',  '_self')
  } else {
    // Focus first invalid text input for user accessibility
    if (!isFNameValid) fNameIn.focus();
    else if (!isLNameValid) lNameIn.focus();
    else if (!isEmailValid) emailInput.focus();
    else if (!isStateValid) stateInput.focus();
    else if (!isCityValid) cityInput.focus();
  }
});
}



//localStorage.removeItem('personalData')