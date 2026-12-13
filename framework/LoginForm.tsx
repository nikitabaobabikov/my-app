import { useState } from 'react';
import type { SubmitEvent } from 'react';

function LoginForm() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({ login: false, passLength: false, digit: false, uppercase: false, lowercase: false, punctuation: false });

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      login: login.length < 3,
      passLength: password.length < 8,
      digit: !/[0-9]/.test(password),
      uppercase: !/[A-Z]/.test(password),
      lowercase: !/[a-z]/.test(password),
      punctuation: !/[.,?/#!$%^&*;:{}=\-_`~()]/.test(password),
    };

    setErrors(newErrors);

    const isValid = !Object.values(newErrors).some((error) => error === true);

    if (isValid) {
      const VALID_LOGIN = 'user123';
      const VALID_PASSWORD = 'Qwerty123!';
      
      if (login === VALID_LOGIN && password === VALID_PASSWORD) {
        if (remember) localStorage.setItem('savedLogin', login);
        else localStorage.removeItem('savedLogin');
        alert('Успешный вход');
      } else {
        alert('Неверный логин или пароль');
      }
    }
  };

  return (
    <section id="form-fields">
      <form name="loginForm" onSubmit={handleSubmit}>
        <p><button type="button">Войти c аккаунтом Google</button></p>
        <p><button type="button">Войти с помощью Microsoft</button></p>
        <p className="or">или</p>

        <div className="form-field">
          <input 
            type="text" 
            name="login" 
            placeholder="Эл. почта или телефон"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            aria-label="Эл. почта или телефон"
          />
          {errors.login && <p className="error" style={{ display: 'block' }}>Логин должен быть длиннее 3 символов</p>}
        </div>

        <div className="form-field">
          <input 
            type="password" 
            name="password" 
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label="Пароль"
          />
          {errors.passLength && <p className="error" style={{ display: 'block' }}>Длина должна быть не меньше 8</p>}
          {errors.digit && <p className="error" style={{ display: 'block' }}>Хотя бы одна цифра</p>}
          {errors.uppercase && <p className="error" style={{ display: 'block' }}>Хотя бы одна заглавная буква</p>}
          {errors.lowercase && <p className="error" style={{ display: 'block' }}>Хотя бы одна прописная буква</p>}
          {errors.punctuation && <p className="error" style={{ display: 'block' }}>Хотя бы один знак пунктуации</p>}
        </div>

        <a href="#">Забыли пароль?</a>
        
        <p>
          <label>
            <input 
              type="checkbox" 
              checked={remember} 
              onChange={(e) => setRemember(e.target.checked)} 
            />
            Запомнить меня
          </label>
        </p>
        
        <button type="submit">Войти</button>
        <p>Не зарегистрированы на нашем сайте? <a href="#">Присоединиться</a></p>
      </form>
    </section>
  );
}

export default LoginForm;