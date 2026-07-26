import { useNavigate } from 'react-router-dom';
import * as S from '../App.styles';

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <S.AuthContainer>
      <S.AuthCard>
        <S.AuthTitle>Вход</S.AuthTitle>
        <S.Form onSubmit={(e) => e.preventDefault()}>
          <S.FormGroup>
            <S.Input type="text" placeholder="Логин" />
          </S.FormGroup>
          <S.FormGroup style={{ marginTop: '12px' }}>
            <S.Input type="password" placeholder="Пароль" />
          </S.FormGroup>
          <S.SubmitButton type="submit" style={{ marginTop: '24px' }}>
            Войти
          </S.SubmitButton>
        </S.Form>
        <S.AuthText>Нужно зарегистрироваться?</S.AuthText>
        <S.AuthLink onClick={() => navigate('/register')}>
          Регистрация здесь
        </S.AuthLink>
      </S.AuthCard>
    </S.AuthContainer>
  );
}