import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LoginForm from './LoginForm';

describe('LoginForm', () => {
  it('должен отрисовывать кнопку входа', () => {
    render(<LoginForm />);
    const submitButton = screen.getByRole('button', { name: /Войти/i });
    expect(submitButton).toBeDefined();
  });
});

const validatePassword = (password: string) => {
  return (
    password.length >= 8 &&
    /[0-9]/.test(password) &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[.,?/#!$%^&*;:{}=\-_`~()]/.test(password)
  );
};

describe('Проверка пароля', () => {
  it('должен возвращать true для правильного пароля', () => {
    expect(validatePassword('Qwerty123!')).toBe(true);
  });

  it('должен возвращать false, если пароль короче 8 символов', () => {
    expect(validatePassword('Qw1!')).toBe(false);
  });

  it('должен возвращать false, если нет цифры', () => {
    expect(validatePassword('Qwerty!@#')).toBe(false);
  });

  it('должен возвращать false, если нет заглавной буквы', () => {
    expect(validatePassword('qwerty123!')).toBe(false);
  });
});
