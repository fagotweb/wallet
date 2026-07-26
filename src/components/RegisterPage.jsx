import { useNavigate } from 'react-router-dom';
import * as S from '../App.styles';

export default function RegisterPage() {
  const navigate = useNavigate();

  return (
    <S.AuthContainer>
      <S.AuthCard>
        <S.AuthTitle>Регистрация</S.AuthTitle>
        <S.Form onSubmit={(e) => e.preventDefault()}>
          <S.FormGroup>
            <S.Input type="text" placeholder="Имя Фамилия" />
          </S.FormGroup>
          <S.FormGroup style={{ marginTop: '12px' }}>
            <S.Input type="text" placeholder="Эл. почта" />
          </S.FormGroup>
          <S.FormGroup style={{ marginTop: '12px' }}>
            <S.Input type="password" placeholder="Пароль" />
          </S.FormGroup>
          <S.SubmitButton type="submit" style={{ marginTop: '24px' }}>
            Зарегистрироваться
          </S.SubmitButton>
        </S.Form>
        <S.AuthText>Уже есть аккаунт?</S.AuthText>
        <S.AuthLink onClick={() => navigate('/login')}>
          Войти в систему
        </S.AuthLink>
      </S.AuthCard>
    </S.AuthContainer>
  );
}