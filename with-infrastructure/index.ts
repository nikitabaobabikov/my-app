const loginForm = document.forms.namedItem('loginForm') as HTMLFormElement;

const loginField = loginForm.login;
const passwordField = loginForm.password;
const rememberCheckbox = loginForm.remember;

const isPasswordLongEnough = (string: string) => {
  return string.length >= 8;
};

const isLoginLongEnough = (string: string) => {
  return string.length >= 3;
};

const containsADigit = (string: string) => {
  return /[0-9]/.test(string);
};

const containsUpperCaseLetter = (string: string) => {
  return /[A-Z]/.test(string);
};

const containsLowerCaseLetter = (string: string) => {
  return /[a-z]/.test(string);
};

const containsPunctuationMark = (string: string) => {
  return /[.,?/#!$%^&*;:{}=\-_`~()]/.test(string);
};

const isFormValid = () => {
  const errorFields = document.querySelectorAll('.error');

  return [...errorFields].every((errorField) => {
    return window.getComputedStyle(errorField).display === 'none';
  });
};

const toggleErrorMessage = ({
  condition,
  errorMessages,
  errorType,
}: {
  condition: boolean;
  errorMessages: HTMLCollection;
  errorType: string;
}) => {
  const errorElement = errorMessages.namedItem(errorType) as HTMLElement;

  if (condition) {
    errorElement.style.display = 'none';
  } else {
    errorElement.style.display = 'block';
  }
};

const savedLogin = localStorage.getItem('savedLogin');
if (savedLogin) {
  loginField.value = savedLogin;
  rememberCheckbox.checked = true;
}

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const loginErrorMessages = loginField.parentElement.children;
  const loginFieldValue = loginField.value;

  toggleErrorMessage({
    condition: isLoginLongEnough(loginFieldValue),
    errorMessages: loginErrorMessages,
    errorType: 'loginLength',
  });

  const passwordErrorMessages = passwordField.parentElement.children;
  const passwordFieldValue = passwordField.value;

  toggleErrorMessage({
    condition: isPasswordLongEnough(passwordFieldValue),
    errorMessages: passwordErrorMessages,
    errorType: 'passLength',
  });

  toggleErrorMessage({
    condition: containsADigit(passwordFieldValue),
    errorMessages: passwordErrorMessages,
    errorType: 'digit',
  });

  toggleErrorMessage({
    condition: containsUpperCaseLetter(passwordFieldValue),
    errorMessages: passwordErrorMessages,
    errorType: 'uppercase',
  });

  toggleErrorMessage({
    condition: containsLowerCaseLetter(passwordFieldValue),
    errorMessages: passwordErrorMessages,
    errorType: 'lowercase',
  });

  toggleErrorMessage({
    condition: containsPunctuationMark(passwordFieldValue),
    errorMessages: passwordErrorMessages,
    errorType: 'punctuation',
  });

  if (isFormValid()) {
    const VALID_LOGIN = 'user123';
    const VALID_PASSWORD = 'Qwerty123!';

    if (
      loginFieldValue === VALID_LOGIN &&
      passwordFieldValue === VALID_PASSWORD
    ) {
      if (rememberCheckbox.checked) {
        localStorage.setItem('savedLogin', loginFieldValue);
      } else {
        localStorage.removeItem('savedLogin');
      }

      alert('Успешный вход!');
    } else {
      alert('Неверный логин или пароль');
    }
  }
});
