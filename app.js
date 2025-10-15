document.getElementById('name').addEventListener('blur', validateName);
document.getElementById('postal').addEventListener('blur', validatePostal);
document.getElementById('email').addEventListener('blur', validateEmail);
document.getElementById('phone').addEventListener('blur', validatePhone);

function validateName() {
  const name = document.getElementById('name');
  const nameError = document.getElementById('nameError')
  const re = /^[a-zA-Z]{2,10}$/;

  if (!re.test(name.value)) {
    name.classList.add('text-red-500', 'text-sm', 'mt-2', 'border', 'border-red-500');
    nameError.classList.remove('hidden');
  } else {
    name.classList.remove('text-red-500', 'text-sm', 'mt-2', 'border', 'border-red-500')
    nameError.classList.add('hidden');
  }
}

function validatePostal() {
  const postal = document.getElementById('postal');
  const postalError = document.getElementById('postalError')
  const re = /^[0-9]{6}$/;

  if (!re.test(postal.value)) {
    postal.classList.add('text-red-500', 'text-sm', 'mt-2', 'border', 'border-red-500');
    postalError.classList.remove('hidden');
  } else {
    postal.classList.remove('text-red-500', 'text-sm', 'mt-2', 'border', 'border-red-500')
    postalError.classList.add('hidden');
  }
}

function validateEmail() {
  const phone = document.getElementById('email');
  const emailError = document.getElementById('emailError')
  const re = /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;

  if (!re.test(email.value)) {
    email.classList.add('text-red-500', 'text-sm', 'mt-2', 'border', 'border-red-500');
    emailError.classList.remove('hidden');
  } else {
    email.classList.remove('text-red-500', 'text-sm', 'mt-2', 'border', 'border-red-500')
    emailError.classList.add('hidden');
  }
}

function validatePhone() {
  const phone = document.getElementById('phone');
  const phoneError = document.getElementById('phoneError')
  const re = /^\(?\d{3}\)?[-. ]?\d{4}[-. ]?\d{4}$/;

  if (!re.test(phone.value)) {
    phone.classList.add('text-red-500', 'text-sm', 'mt-2', 'border', 'border-red-500');
    phoneError.classList.remove('hidden');
  } else {
    phone.classList.remove('text-red-500', 'text-sm', 'mt-2', 'border', 'border-red-500')
    phoneError.classList.add('hidden');
  }
}