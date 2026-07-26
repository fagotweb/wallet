import * as S from '../App.styles';
import logoSvg from '../assets/logo.svg';

export default function Header({ activeTab, setActiveTab }) {
  return (
    <S.Header>
      <S.Logo>          
          <img src={logoSvg} alt="Skypro.Wallet" style={{ width: '24px', height: '24px' }} />
          Skypro.Wallet
        </S.Logo>
      <S.Nav>
        <S.NavButton 
          $active={activeTab === 'expenses'} 
          onClick={() => setActiveTab('expenses')}
        >
          Мои расходы
        </S.NavButton>
        <S.NavButton 
          $active={activeTab === 'analysis'} 
          onClick={() => setActiveTab('analysis')}
        >
          Анализ расходов
        </S.NavButton>
      </S.Nav>
      <S.LogoutButton>Выйти</S.LogoutButton>
    </S.Header>
  );
}