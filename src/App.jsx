import { NavLink, useLocation } from 'react-router-dom';
import AppRoutes from './routes';
import * as S from './App.styles';

export default function App() {
  const location = useLocation();
  
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (isAuthPage) {
    return <AppRoutes />;
  }

  return (
    <S.Container>
      <S.Header>
        <S.Logo><span>■</span>Skypro.Wallet</S.Logo>
        <S.Nav>
          <S.NavButton 
            as={NavLink} 
            to="/expenses"
            style={({ isActive }) => ({
              color: isActive ? '#6b21a8' : '#111827',
              borderBottom: isActive ? '2px solid #6b21a8' : '2px solid transparent',
              fontWeight: isActive ? '600' : '500'
            })}
          >
            Мои расходы
          </S.NavButton>
          
          <S.NavButton 
            as={NavLink} 
            to="/analysis"
            style={({ isActive }) => ({
              color: isActive ? '#6b21a8' : '#111827',
              borderBottom: isActive ? '2px solid #6b21a8' : '2px solid transparent',
              fontWeight: isActive ? '600' : '500'
            })}
          >
            Анализ расходов
          </S.NavButton>
        </S.Nav>
        <S.LogoutButton>Выйти</S.LogoutButton>
      </S.Header>

      <S.Main>
        <AppRoutes />
      </S.Main>
    </S.Container>
  );
}