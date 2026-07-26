import { useState } from 'react';
import * as S from '../App.styles';

import bagIcon from '../assets/bag.svg';
import carIcon from '../assets/car.svg';
import houseIcon from '../assets/house.svg';
import gameboyIcon from '../assets/gameboy.svg';
import teacherIcon from '../assets/teacher.svg';
import vectorIcon from '../assets/Vector.svg';
import trashIcon from '../assets/baggray.svg';

export default function ExpensesPage() {
  const [activeCategory, setActiveCategory] = useState('Еда');

  const expenses = [
    { id: 1, desc: 'Пятерочка', cat: 'Еда', date: '03.07.2024', sum: '3 500 ₽' },
    { id: 2, desc: 'Яндекс Такси', cat: 'Транспорт', date: '03.07.2024', sum: '730 ₽' },
    { id: 3, desc: 'Аптека Вита', cat: 'Другое', date: '03.07.2024', sum: '1 200 ₽' },
    { id: 4, desc: 'Бургер Кинг', cat: 'Еда', date: '03.07.2024', sum: '950 ₽' },
    { id: 5, desc: 'Деливери', cat: 'Еда', date: '02.07.2024', sum: '1 320 ₽' },
  ];

  const categories = [
    { name: 'Еда', icon: <img src={bagIcon} alt="" /> },
    { name: 'Транспорт', icon: <img src={carIcon} alt="" /> },
    { name: 'Жилье', icon: <img src={houseIcon} alt="" /> },
    { name: 'Развлечения', icon: <img src={gameboyIcon} alt="" /> },
    { name: 'Образование', icon: <img src={teacherIcon} alt="" /> },
    { name: 'Другое', icon: <img src={vectorIcon} alt="" /> },
  ];

  return (
    <>
      <S.Title>Мои расходы</S.Title>
      
      <S.ContentGrid>
        {/* Таблица расходов */}
        <S.Card>
          <S.CardTitle>Таблица расходов</S.CardTitle>
          <S.TableWrapper>
            <S.Table>
              <thead>
                <tr>
                  <S.Th>Описание</S.Th>
                  <S.Th>Категория</S.Th>
                  <S.Th>Дата</S.Th>
                  <S.Th>Сумма</S.Th>
                  <S.Th style={{ width: '40px' }}></S.Th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((item) => (
                  <tr key={item.id}>
                    <S.Td $medium>{item.desc}</S.Td>
                    <S.Td $muted>{item.cat}</S.Td>
                    <S.Td $muted>{item.date}</S.Td>
                    <S.Td $bold>{item.sum}</S.Td>
                    <S.Td style={{ textAlign: 'right' }}>
                      <S.DeleteButton><img src={trashIcon} alt="Удалить" style={{ width: '16px' }} /></S.DeleteButton>
                    </S.Td>
                  </tr>
                ))}
              </tbody>
            </S.Table>
          </S.TableWrapper>
        </S.Card>

        {/* Форма нового расхода */}
        <S.Card>
          <S.CardTitle>Новый расход</S.CardTitle>
          <S.Form onSubmit={(e) => e.preventDefault()}>
            <S.FormGroup>
              <S.Label>Описание</S.Label>
              <S.Input type="text" placeholder="Введите описание" />
            </S.FormGroup>

            <S.FormGroup>
              <S.Label>Категория</S.Label>
              <S.CategoryGrid>
                {categories.map((cat) => (
                  <S.CategoryButton
                    key={cat.name}
                    type="button"
                    $active={activeCategory === cat.name}
                    onClick={() => setActiveCategory(cat.name)}
                  >
                    {cat.icon}
                    {cat.name}
                  </S.CategoryButton>
                ))}
              </S.CategoryGrid>
            </S.FormGroup>

            <S.FormGroup>
              <S.Label>Дата</S.Label>
              <S.Input type="text" placeholder="Введите дату" />
            </S.FormGroup>

            <S.FormGroup>
              <S.Label>Сумма</S.Label>
              <S.Input type="text" placeholder="Введите сумму" />
            </S.FormGroup>

            <S.SubmitButton type="submit">Добавить новый расход</S.SubmitButton>
          </S.Form>
        </S.Card>
      </S.ContentGrid>
    </>
  );
}