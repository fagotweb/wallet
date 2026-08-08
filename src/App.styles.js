import styled from "styled-components";

export const Container = styled.div`
  min-height: 100vh;
  background-color: #f9fafb;
  color: #111827;
  font-family: "Montserrat", sans-serif;
  box-sizing: border-box;
  * {
    box-sizing: border-box;
    font-family: "Montserrat", sans-serif;
  }
`;

export const Header = styled.header`
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 16px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
    padding: 16px;
    align-items: center; 
    justify-content: center;
  }
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 700;
  span {
    color: #6b21a8;
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 32px;
`;

export const NavButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  padding-bottom: 4px;
  transition: color 0.2s ease;
  text-decoration: none;
  font-weight: ${(props) => (props.$active ? "600" : "500")};
  color: ${(props) => (props.$active ? "#6b21a8" : "#111827")};
  border-bottom: ${(props) =>
    props.$active ? "2px solid #6b21a8" : "2px solid transparent"};
  &:hover {
    color: #6b21a8;
  }
`;

export const LogoutButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #030712;
  &:hover {
    color: #6b21a8;
  }
`;

export const Main = styled.main`
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px;
  width: 100%;

  @media (max-width: 768px) {
    padding: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

export const Title = styled.h1`
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 32px;
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  width: 100%;
  align-items: start;
  @media (min-width: 1024px) {
    grid-template-columns: 2fr 1fr;
  }
`;

export const AnalysisGrid = styled(ContentGrid)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  width: 100%;
  align-items: start;

  @media (min-width: 1024px) {
    grid-template-columns: 379px 1fr;
  }

  @media (max-width: 1023px) {
    justify-content: center;
    justify-items: center;
  }
`;

export const Card = styled.div`
  background-color: #ffffff;
  border-radius: 30px;
  padding: 32px 40px;
  border: 1px solid #f3f4f6;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const AnalysisCard = styled(Card)`
  height: 540px;
  padding: 32px 24px;
  box-sizing: border-box;

  @media (max-width: 1023px) {
    width: 100%;
    max-width: 440px;
    height: auto;
    padding: 24px 16px;
  }
`;

export const CardTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 24px;
  padding-left: 26px;
`;

// --- СТИЛИ ТАБЛИЦЫ И ФОРМЫ ---
export const TableWrapper = styled.div`
  overflow-x: auto;
  max-height: 430px;
  padding-right: 4px;

  &::-webkit-scrollbar {
    width: 4px;
    height: 4px; 
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: #D9D9D9;
    border-radius: 10px;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;

  @media (max-width: 640px) {
    min-width: 500px; 
  }
`;

export const Th = styled.th`
  color: #9ca3af;
  font-weight: 400;
  padding-bottom: 12px;
  border-bottom: 1px solid #f3f4f6;
  text-align: left;
`;

export const Td = styled.td`
  padding: 14px 0;
  border-bottom: 1px solid #f9fafb;
  color: ${(props) => (props.$muted ? "#6b7280" : "inherit")};
  font-weight: ${(props) =>
    props.$bold ? "600" : props.$medium ? "500" : "400"};
`;

export const DeleteButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #9ca3af;
  &:hover {
    color: #ef4444;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0;
  padding: 0;
  & > div + div {
    margin-top: 12px;
  }
  & > button {
    margin-top: 24px;
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0;
  padding: 0;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 6px;
  display: flex;
  align-items: center;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid ${(props) => (props.$isError ? "#EF4444" : "#D1D5DB")};
  background-color: ${(props) => (props.$isError ? "#FEF2F2" : "#FFFFFF")};
  color: #111827;
  font-family: "Montserrat", sans-serif;
  font-size: 14px;
  box-sizing: border-box;
  outline: none;
  transition: all 0.2s ease;

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    border-color: ${(props) => (props.$isError ? "#EF4444" : "#C084FC")};
    background-color: ${(props) => (props.$isError ? "#FEF2F2" : "#FAF5FF")};
  }
`;

/* Сообщение об ошибке под конкретным инпутом */
export const FieldError = styled.span`
  color: #ef4444;
  font-size: 11px;
  font-weight: 500;
  margin-top: 4px;
`;

export const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  width: 100%;
  padding: 4px;
  border-radius: 14px;
  border: 1px solid ${(props) => (props.$isError ? "#EF4444" : "transparent")};
  background-color: ${(props) => (props.$isError ? "#FEF2F2" : "transparent")};
`;

export const CategoryButton = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid ${(props) => (props.$active ? "#6b21a8" : "#e5e7eb")};
  background-color: ${(props) => (props.$active ? "#faf5ff" : "#f9fafb")};
  color: ${(props) => (props.$active ? "#6b21a8" : "#374151")};
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  img {
    margin-right: 12px;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
`;

export const SubmitButton = styled.button`
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: none;
  background-color: ${(props) => (props.disabled ? "#9CA3AF" : "#6B21A8")};
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  font-family: "Montserrat", sans-serif;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  transition: background-color 0.2s;

  &:hover {
    background-color: ${(props) => (props.disabled ? "#9CA3AF" : "#581C87")};
  }
`;

/* Динамическая красная звёздочка ошибки */
export const ErrorStar = styled.span`
  color: #ef4444;
  margin-left: 4px;
  font-weight: bold;
`;

// --- СТИЛИ КАЛЕНДАРЯ ---
export const CalendarDaysHeader = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 40px);
  gap: 5px;
  justify-content: center;
  text-align: center;
  color: #9ca3af;
  font-size: 11px;
  font-weight: 500;
  margin-bottom: 12px;
  text-transform: lowercase;
`;

export const CalendarMonthTitle = styled.h3`
  font-size: 13px;
  font-weight: 700;
  color: #111827;
  padding-left: 26px;
  margin: 16px 0 12px 0;
`;

export const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 40px);
  grid-auto-rows: 40px;
  gap: 8px 5px;
  justify-content: center;
`;

export const CalendarScrollContainer = styled.div`
  overflow-y: auto;
  flex: 1;
  padding-right: 4px;

  /* Убираем боковой скролл, если он случайно вылезает */
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: #d9d9d9;
    border-radius: 10px;
  }
`;

export const CalendarCell = styled.button`
  background: ${(props) => (props.$active ? "#F5EFFF" : "#F4F5F6")};
  border: ${(props) => (props.$active ? "1px solid #C084FC" : "none")};
  color: ${(props) => (props.$active ? "#6B21A8" : "#111827")};

  width: 40px;
  height: 40px;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  font-family: inherit;
  font-size: 11px;
  font-weight: ${(props) => (props.$active ? "600" : "500")};
  cursor: pointer;
  padding: 0;
  box-sizing: border-box;
  transition: background-color 0.1s ease;

  &:hover {
    background: ${(props) => (props.$active ? "#F5EFFF" : "#E5E7EB")};
  }
`;
// --- СТИЛИ ГРАФИКА ---
export const ChartHeader = styled.div`
  margin-bottom: 32px;
  h3 {
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 4px 0;
  }
  span {
    color: #9ca3af;
    font-size: 12px;
  }
`;
export const ChartContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 280px;
  margin-top: auto;
  padding-bottom: 24px;
  width: 100%;
  gap: 32px;

  @media (max-width: 480px) {
    height: 220px;
    gap: 12px;
  }
`;

export const ChartColumnWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  height: 100%;
  justify-content: flex-end;
  min-width: 0;
`;

export const ChartBar = styled.div`
  width: 100%;
  max-width: 94px;
  background-color: ${(props) => props.$bgColor || "#6b21a8"};
  height: ${(props) => props.$height || "4%"};
  border-radius: 8px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  transition: height 0.3s ease-in-out;

  @media (max-width: 768px) {
    max-width: 44px;
  }
`;

export const ChartBarLabel = styled.span`
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
`;

export const ChartCategoryName = styled.span`
  font-size: 12px;
  color: #6b7280;
  margin-top: 16px;
  display: block;

   @media (max-width: 480px) {
    font-size: 10px;
  }
`;

// --- СТИЛИ ДЛЯ СТРАНИЦ АВТОРИЗАЦИИ  --
export const AuthContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f9fafb;
  font-family: "Montserrat", sans-serif;
  padding: 20px;
`;

export const AuthCard = styled.div`
  background-color: #ffffff;
  border-radius: 30px;
  padding: 50px 40px;
  width: 100%;
  max-width: 360px;
  border: 1px solid #f3f4f6;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  box-sizing: border-box;
`;

export const AuthTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 32px 0;
  text-align: center;
`;

export const AuthText = styled.p`
  font-size: 12px;
  color: #9ca3af;
  margin-top: 28px;
  margin-bottom: 6px;
  text-align: center;
  width: 100%;
`;

export const AuthLink = styled.button`
  background: none;
  border: none;
  color: #6b21a8;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  padding: 0;
  display: inline-block;
  margin: 0 auto;
  font-family: "Montserrat", sans-serif;

  &:hover {
    color: #581c87;
  }
`;

/* Общий блок сообщения об ошибке от API сервера */
export const ErrorMessage = styled.div`
  color: #ef4444;
  font-size: 12px;
  font-weight: 500;
  margin-top: 12px;
  text-align: left;
  line-height: 1.4;
`;

// --- СТИЛИ МОДАЛЬНОГО ОКНА ---
export const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
`;

export const ModalBox = styled.div`
  background-color: #ffffff;
  border-radius: 24px;
  padding: 32px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const ModalTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: #111827;
  margin: 0;
`;

export const ModalActions = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;
`;

export const ModalButton = styled.button`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  font-family: "Montserrat", sans-serif;
  cursor: pointer;
  border: none;
  transition: background-color 0.2s;

  /* Стили для кнопки удаления (основная) */
  background-color: ${(props) => (props.$danger ? "#ef4444" : "#f3f4f6")};
  color: ${(props) => (props.$danger ? "#ffffff" : "#374151")};

  &:hover {
    background-color: ${(props) => (props.$danger ? "#dc2626" : "#e5e7eb")};
  }
`;
