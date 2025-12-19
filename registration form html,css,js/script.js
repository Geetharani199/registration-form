const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const checkPassword = document.getElementById('check-password');

// Show input error message
function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.className = 'form-group error';
    const small = formGroup.querySelector('small');
    small.innerText = message;
}

// Show success outline
function showSuccess(input) {
    const formGroup = input.parentElement;
    formGroup.className = 'form-group success';
}

// Check email is valid
function checkEmail(input) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (re.test(input.value.trim())) {
        showSuccess(input);
    } else {
        showError(input, 'Email is not valid');
    }
}

// Check required fields
function checkRequired(inputArr) {
    let isValid = true;
    inputArr.forEach(function(input) {
        if (input.value.trim() === '') {
            showError(input, `${getFieldName(input)} is required`);
            isValid = false;
        } else {
            showSuccess(input);
        }
    });
    return isValid;
}

// Check passwords match
function checkPasswordsMatch(input1, input2) {
    if (input1.value !== input2.value) {
        showError(input2, 'Passwords do not match');
    }
}

// Get field name
function getFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

// Event listener
if(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Check Required
        checkRequired([username, email, password, checkPassword]);
        
        // Check Email Pattern
        if(email.value.trim() !== '') {
            checkEmail(email);
        }
        
        // Check Match
        if(password.value.trim() !== '' && checkPassword.value.trim() !== '') {
             checkPasswordsMatch(password, checkPassword);
        }
        
        // Final Success Check
        const formGroups = document.querySelectorAll('.form-group');
        let allSuccess = true;
        
        // Iterate to check if any class contains 'error' or does not contain 'success'
        formGroups.forEach(group => {
            if(group.classList.contains('error') || !group.classList.contains('success')) {
                allSuccess = false;
            }
        });
        
        // Manual override for empty form submission
        if(username.value === '' || email.value === '') allSuccess = false;

        if(allSuccess) {
            alert('Registration Successful! For Vts');
            form.reset();
            formGroups.forEach(group => group.classList.remove('success'));
        }
    });
}