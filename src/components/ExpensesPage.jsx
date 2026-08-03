import { useState, useEffect } from 'react';
import { getTransactions, createTransaction, deleteTransaction } from '../services/transactions';
import * as S from '../App.styles';

import bagIcon from '../assets/bag.svg';
import carIcon from '../assets/car.svg';
import houseIcon from '../assets/house.svg';
import gameboyIcon from '../assets/gameboy.svg';
import teacherIcon from '../assets/teacher.svg';
import vectorIcon from '../assets/Vector.svg';
import trashIcon from '../assets/baggray.svg';

// Карта перевода категорий для бэкенда
const CATEGORY_MAP = {
  'Еда': 'food',
  'Транспорт': 'transport',
  'Жилье': 'housing',
  'Развлечения': 'entertainment',
  'Образование': 'education',
  'Другое': 'other'
};

// Обратная карта для вывода в таблице
const REVERSE_CATEGORY_MAP = {
  'food': 'Еда',
  'transport': 'Транспорт',
  'housing': 'Жилье',
  'entertainment': 'Развлечения',
  'education': 'Образование',
  'other': 'Другое'
};

export default function ExpensesPage() {
  // Динамический стейт для транзакций с бэкенда
  const [transactions, setTransactions] = useState([]);
  
  // Стейты формы
  const [activeCategory, setActiveCategory] = useState('Еда');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');

  // Индикаторы загрузки и ошибок
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Список категорий для кнопок
  const categories = [
    { name: 'Еда', icon: <img src={bagIcon} alt="" /> },
    { name: 'Транспорт', icon: <img src={carIcon} alt="" /> },
    { name: 'Жилье', icon: <img src={houseIcon} alt="" /> },
    { name: 'Развлечения', icon: <img src={gameboyIcon} alt="" /> },
    { name: 'Образование', icon: <img src={teacherIcon} alt="" /> },
    { name: 'Другое', icon: <img src={vectorIcon} alt="" /> },
  ];

  // 1. Загрузка списка транзакций при открытии страницы
  const loadTransactions = async () => {
    try {
      setIsLoading(true);
      const data = await getTransactions();
      setTransactions(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  // 2. Добавление новой транзакции
  const handleAddTransaction = async (e) => {
    e.preventDefault();
    setError(null);

    if (!description.trim() || !amount.trim() || !date.trim()) {
      alert('Пожалуйста, заполните все поля формы');
      return;
    }

    try {
      setIsLoading(true);
      
      // Отправляем трансакцию на бэкенд, переводя категорию на английский
      await createTransaction({
        description,
        amount: Number(amount),
        category: CATEGORY_MAP[activeCategory],
        date
      });

      // Сбрасываем форму
      setDescription('');
      setAmount('');
      setDate('');
      setActiveCategory('Еда');

      // Перезагружаем список, чтобы увидеть новую запись
      await loadTransactions();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Удаление транзакции
  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить эту транзакцию?')) return;
    
    try {
      setIsLoading(true);
      await deleteTransaction(id);
      await loadTransactions(); // Обновляем таблицу
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <S.Title>Мои расходы</S.Title>
      
      {error && <div style={{ color: '#ef4444', marginBottom: '16px' }}>Ошибка: {error}</div>}

      <S.ContentGrid style={{ opacity: isLoading ? 0.7 : 1, pointerEvents: isLoading ? 'none' : 'auto' }}>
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
                {transactions.length === 0 ? (
                  <tr>
                    <S.Td colSpan="5" style={{ textAlign: 'center', color: '#9ca3af' }}>
                      Список транзакций пуст. Добавьте первый расход!
                    </S.Td>
                  </tr>
                ) : (
                  transactions.map((item) => (
                    <tr key={item.id}>
                      <S.Td $medium>{item.description}</S.Td>
                      <S.Td $muted>{REVERSE_CATEGORY_MAP[item.category] || item.category}</S.Td>
                      <S.Td $muted>{item.date}</S.Td>
                      <S.Td $bold style={{ color: item.amount < 0 ? '#111827' : '#10b981' }}>
                        {item.amount.toLocaleString()} ₽
                      </S.Td>
                      <S.Td style={{ textAlign: 'right' }}>
                        <S.DeleteButton onClick={() => handleDelete(item.id)}>
                          <img src={trashIcon} alt="Удалить" style={{ width: '16px' }} />
                        </S.DeleteButton>
                      </S.Td>
                    </tr>
                  ))
                )}
              </tbody>
            </S.Table>
          </S.TableWrapper>
        </S.Card>

        {/* Форма нового расхода */}
        <S.Card>
          <S.CardTitle>Новый расход</S.CardTitle>
          <S.Form onSubmit={handleAddTransaction}>
            <S.FormGroup>
              <S.Label>Описание</S.Label>
              <S.Input 
                type="text" 
                placeholder="Введите описание" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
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
              <S.Input 
                type="text" 
                placeholder="Например, 6-1-2026" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </S.FormGroup>

            <S.FormGroup>
              <S.Label>Сумма</S.Label>
              <S.Input 
                type="number" 
                placeholder="Введите сумму (например, 500)" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </S.FormGroup>

            <S.SubmitButton type="submit" disabled={isLoading}>
              {isLoading ? 'Добавление...' : 'Добавить новый расход'}
            </S.SubmitButton>
          </S.Form>
        </S.Card>
      </S.ContentGrid>
    </>
  );
}