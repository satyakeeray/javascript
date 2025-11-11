

const fields = [
    {
        id: "company-name",
        message: {
            required: "Please enter company name"
        }
    },
    {
        id: "email",
        message: {
            required: "Please enter email",
            email: "Please enter a valid email"
        }
    },
    {
        id: "password",
        message: {
            required: "Please enter password",
            min: "Password must be at least 6 characters"
        }
    },
    {
        id: "phone-number",
        message: {
            required: "Please enter phone number",
            numeric: "Phone number must be numeric"
        }
    },
    {
        id: "country-code",
        message: {
            required: "Please select country code"
        }
    },
    {
        id: "terms",
        message: {
            required: "Please accept terms and conditions"
        }
    }
];
document.addEventListener( 'DOMContentLoaded', () => {
    const countryCodes = [
        { name: "India", code: "+91" },
        { name: "United States", code: "+1" },
        { name: "United Kingdom", code: "+44" }
    ];
    const select        = document.getElementById("country-code");
    const signUpBtn     = document.querySelector('#sign-up-btn');
    const textFields    = document.querySelectorAll('.text-field');
    const dropDowns     = document.querySelectorAll('.dropdown-field');
    const checkBoxs     = document.querySelectorAll('.checkbox');
    const backBtn       = document.getElementById('backBtn');
    countryCodes.forEach(item => {
        const option = document.createElement("option");
        option.value = item.code;
        option.textContent = `${item.name} (${item.code})`;
        select.appendChild(option);
    });
    textFields.forEach( (el) => {
        el.addEventListener( 'keyup', function() {
            removeMessage(el.id);
        });
    });
    dropDowns.forEach( (el) => {
        el.addEventListener( 'change', function() {
            removeMessage(el.id);
        });
    });
    checkBoxs.forEach( (el) => {
        el.addEventListener( 'change', function() {
            removeMessage(el.id);
        });
    });
    signUpBtn.addEventListener( 'click', (event) => {
        event.preventDefault();
        let validForm = validateForm();
        console.log(validForm);
        if( !validForm ) {
            return false;
        }
        let mainObj = [];
        fields.forEach( (el) => {
            let elementId = el.id;
            if( elementId != 'password' ) {
                let innerObj = {
                    [elementId] : document.querySelector(`#${elementId}`).value
                }
                mainObj.push(innerObj);
            }
        });
        displayData(mainObj);
    });
    backBtn.addEventListener('click', (event) => {
        event.preventDefault();
        hideDataSection();
    })
});



function validateForm() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^(\+\d{1,3}[- ]?)?\d{10}$/;
    let isValid = true;
    document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
    fields.forEach(function (el) {
        let elementId = el.id;
        let elementValue = document.querySelector(`#${elementId}`).value;
        if( elementValue == '' ) {
            let required = el.message?.required;
            showErrorMEssage(elementId, required);
            isValid = false;
        }
        if( elementId == 'email' ) {
            if(!emailPattern.test(elementValue)) {
                let emailMessage = el.message?.email;
                showErrorMEssage(elementId, emailMessage);
                isValid = false;
            }
        }
        if( elementId == 'phone-number' ) {
            if(!phonePattern.test(elementValue)) {
                let phoneMessage = el.message?.numeric;
                showErrorMEssage(elementId, phoneMessage);
                isValid = false;
            }
        }
        if( elementId == 'password' ) {
            if(elementValue.length < 6 ) {
                let passowrdMesasge = el.message?.min;
                showErrorMEssage(elementId, passowrdMesasge);
                isValid = false;
            }
        }
        if( elementId == 'terms' ) {
            if( !document.querySelector(`#${elementId}`).checked ) {
                let termsMessage = el.message?.required;
                showErrorMEssage(elementId, termsMessage);
                isValid = false;
            }
        }
    });
    return isValid;  
}

function showErrorMEssage( id, message ) {
    const fieldElement = document.querySelector(`#${id}`);
    const errorElement = document.querySelector(`#${id}-error`);
    if( errorElement ) {
        errorElement.style.display = 'block';
        errorElement.textContent = message;
        fieldElement.style.border = '1px solid red';
    }
}

function removeMessage(id) {
    const fieldElement = document.querySelector(`#${id}`);
    const errorElement = document.querySelector(`#${id}-error`);
    if( errorElement ) {
        errorElement.style.display = 'none';
        errorElement.textContent = '';
        fieldElement.style.border = '1px solid #ccc';
    }
}

function displayData(data) {
    let countryCode = '';
    data.forEach(item => {
        const key = Object.keys(item)[0];
        if (key === 'country-code') {
            countryCode = item[key];
        }
    });
    data.forEach(item => {
        const key = Object.keys(item)[0];
        if (key === 'country-code' || key === 'terms') return;
        if (key === 'phone-number') {
            document.querySelector('#view-country-code').textContent = countryCode;
        }
        const element = document.querySelector(`#view-${key}`);
        if (element) {
            element.textContent = item[key];
        }
    });
    document.querySelector('.form-fields-section').style.display = 'none';
    document.querySelector('.display-data-section').style.display = 'block';
}

function hideDataSection() {
    const allPaceholder = document.querySelectorAll('.data-view');
    allPaceholder.forEach( (el) => {
        el.textContent = '';
    });
    document.querySelector('.form-fields-section').style.display = 'block';
    document.querySelector('.display-data-section').style.display = 'none';
    document.getElementById('request-form').reset();
}