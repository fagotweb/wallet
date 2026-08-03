import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signIn } from '../services/auth';
import * as S from '../App.styles';

export default function LoginPage({ login, user }) {
  const navigate = useNavigate();

  const [loginValue, setLoginValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!loginValue.trim() || !passwordValue.trim()) {
      setError('Заполните все поля');
      return;
    }

    try {
      setIsLoading(true);
      const userData = await signIn({ login: loginValue, password: passwordValue });
      login(userData);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const isButtonDisabled = isLoading || !!error;

  return (
    <S.AuthContainer>
      <S.AuthCard>
        <S.AuthTitle>Вход</S.AuthTitle>
        <S.Form onSubmit={handleSubmit}>
          <S.FormGroup>
            <S.Input 
              type="text" 
              placeholder="Логин" 
              value={loginValue}
              $isError={!!error} // Передаем флаг ошибки в стили
              onChange={(e) => {
                setLoginValue(e.target.value);
                if (error) setError(null);
              }}
              disabled={isLoading}
            />
          </S.FormGroup>
          
          <S.FormGroup style={{ marginTop: '12px' }}> 
            <S.Input 
              type="password" 
              placeholder="Пароль" 
              value={passwordValue}
              $isError={!!error} // Передаем флаг ошибки в стили
              onChange={(e) => {
                setPasswordValue(e.target.value);
                if (error) setError(null);
              }}
              disabled={isLoading}
            />
          </S.FormGroup>

          {error && (
            <S.ErrorMessage>
              Упс! {error}. Введите данные корректно и повторите попытку.
            </S.ErrorMessage>
          )}

          <S.SubmitButton type="submit" style={{ marginTop: '24px' }} disabled={isButtonDisabled}>
            {isLoading ? 'Вход...' : 'Войти'}
          </S.SubmitButton>
        </S.Form>
        
        <S.AuthText>Нужно зарегистрироваться?</S.AuthText>
        <S.AuthLink type="button" onClick={() => navigate('/register')}>
          Регистрация здесь
        </S.AuthLink>
      </S.AuthCard>
    </S.AuthContainer>
  );
}