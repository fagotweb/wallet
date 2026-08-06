import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signUp } from '../services/auth';
import * as S from '../App.styles';

export default function RegisterPage({ login, user }) {
  const navigate = useNavigate();

  const [nameValue, setNameValue] = useState('');
  const [loginValue, setLoginValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  
  const [error, setError] = useState(null);
  const [passwordFieldError, setPasswordFieldError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!nameValue.trim() || !loginValue.trim() || !passwordValue.trim()) {
      setError('Заполните все поля');
      return;
    }

    if (passwordValue.length < 4) {
      setPasswordFieldError('Пароль должен быть не менее 4 символов');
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

  // Кнопка серая, если поля пусты или пароль заведомо короткий
  const isButtonDisabled = isLoading || !nameValue.trim() || !loginValue.trim() || passwordValue.length < 4;

  return (
    <S.AuthContainer>
      <S.AuthCard>
        <S.AuthTitle>Регистрация</S.AuthTitle>
        <S.Form onSubmit={handleSubmit}>
          <S.FormGroup>
            <S.Input 
              type="text" 
              placeholder="Имя" 
              value={nameValue}
              $isError={!!error}
              onChange={(e) => {
                setNameValue(e.target.value);
                if (error) setError(null);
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
              $isError={!!error || !!passwordFieldError}
              onChange={(e) => {
                setPasswordValue(e.target.value);
                if (error) setError(null);
                if (passwordFieldError) setPasswordFieldError(null);
              }}
              disabled={isLoading}
            />
            {passwordFieldError && <S.FieldError>{passwordFieldError}</S.FieldError>}
          </S.FormGroup>

          {error && (
            <S.ErrorMessage>
              {error}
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