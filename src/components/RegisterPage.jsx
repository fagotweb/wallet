import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signUp } from '../services/auth';
import * as S from '../App.styles';

export default function RegisterPage({ login, user }) {
  const navigate = useNavigate();

  // Три стейта для трех инпутов
  const [nameValue, setNameValue] = useState('');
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
    e.preventDefault(); // Блокируем перезагрузку страницы браузером
    setError(null);

    // 1. Валидация на заполненность
    if (!nameValue.trim() || !loginValue.trim() || !passwordValue.trim()) {
      setError('Заполните все поля');
      return;
    }

    // 2. Валидация длины пароля
    if (passwordValue.length < 4) {
      setError('Пароль должен быть не менее 4 символов');
      return;
    }

    try {
      setIsLoading(true);
      const userData = await signUp({ 
        name: nameValue, 
        login: loginValue, 
        password: passwordValue 
      });
      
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
        <S.AuthTitle>Регистрация</S.AuthTitle>
        {/* ВАЖНО: Проверьте, что handleSubmit привязан к onSubmit формы */}
        <S.Form onSubmit={handleSubmit}>
          <S.FormGroup>
            <S.Input 
              type="text" 
              placeholder="Имя" 
              value={nameValue}
              $isError={!!error}
              onChange={(e) => {
                setNameValue(e.target.value);
                if (error) setError(null); // Стираем ошибку, когда пользователь начинает писать
              }}
              disabled={isLoading}
            />
          </S.FormGroup>

          <S.FormGroup style={{ marginTop: '12px' }}>
            <S.Input 
              type="text" 
              placeholder="Логин" 
              value={loginValue}
              $isError={!!error}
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
              $isError={!!error}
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
            {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
          </S.SubmitButton>
        </S.Form>
        
        <S.AuthText>Уже есть аккаунт?</S.AuthText>
        <S.AuthLink type="button" onClick={() => navigate('/login')}>
          Войти здесь
        </S.AuthLink>
      </S.AuthCard>
    </S.AuthContainer>
  );
}