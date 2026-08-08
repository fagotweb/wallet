import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom';
import AppRoutes from './routes';
import * as S from './App.styles';

export default function App() {
  const location = useLocation();

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };
  
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  // Исправлено: передаем пропсы для страниц авторизации
  if (isAuthPage) {
    return <AppRoutes user={user} login={login} />;
  }

  return (
    <S.Container>
      <S.Header>
        <S.Logo><span>■</span>Skypro.Wallet</S.Logo>
        <S.Nav>
          <S.NavButton 
            as={NavLink} 
            to="/" // Изменено на "/" согласно вашему файлу routes.jsx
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
        {/* Добавлено: вешаем функцию выхода на кнопку */}
        <S.LogoutButton onClick={logout}>Выйти</S.LogoutButton>
      </S.Header>

      <S.Main>
        {/* Исправлено: передаем пропсы для защищенных страниц */}
        <AppRoutes user={user} login={login} />
      </S.Main>
    </S.Container>
  );
}