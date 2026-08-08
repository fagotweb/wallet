import { useState, useEffect } from 'react';
import { getTransactions, createTransaction, deleteTransaction } from '../services/transactions';
import * as S from '../App.styles';
import axios from 'axios'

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
  'Развлечения': 'joy',
  'Образование': 'education',
  'Другое': 'others'
};

// Обратная карта для вывода в таблице
const REVERSE_CATEGORY_MAP = {
  'food': 'Еда',
  'transport': 'Транспорт',
  'housing': 'Жилье',
  'joy': 'Развлечения',
  'education': 'Образование',
  'others': 'Другое'
};

const categories = [
  { name: 'Еда', icon: <img src={bagIcon} alt="" /> },
  { name: 'Транспорт', icon: <img src={carIcon} alt="" /> },
  { name: 'Жилье', icon: <img src={houseIcon} alt="" /> },
  { name: 'Развлечения', icon: <img src={gameboyIcon} alt="" /> },
  { name: 'Образование', icon: <img src={teacherIcon} alt="" /> },
  { name: 'Другое', icon: <img src={vectorIcon} alt="" /> },
];

export default function ExpensesPage() {
  // Динамический стейт для транзакций с бэкенда
  const [transactions, setTransactions] = useState([]);

  // Стейты формы
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  // Хранит ID транзакции, которую пользователь ХОЧЕТ удалить
  const [transactionToDelete, setTransactionToDelete] = useState(null);

  // Индикаторы загрузки и ошибок
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Стейт ошибок валидации
  const [fieldErrors, setFieldErrors] = useState({});

  // Динамическая валидация ДАТЫ на лету
  const validateDateDynamic = (value) => {
    const cleanDate = value.trim();
    const validDatePattern = /^\d+[\s\.\-\/]+\d+[\s\.\-\/]+\d+$/;
    
    if (!cleanDate || !validDatePattern.test(cleanDate)) {
      return true; // Есть ошибка
    }
    return false; // Ошибки нет
  };

  // Динамическая валидация СУММЫ на лету
  const validateAmountDynamic = (value) => {
    const cleanAmount = value.trim();
    if (!cleanAmount || isNaN(Number(cleanAmount)) || Number(cleanAmount) <= 0) {
      return true; // Есть ошибка
    }
    return false; // Ошибки нет
  };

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

    // Финальная проверка перед отправкой на сервер
    const errors = {};
    if (!description.trim()) errors.description = true;
    if (!activeCategory) errors.category = true;
    if (validateAmountDynamic(amount)) errors.amount = true;
    if (validateDateDynamic(date)) errors.date = true;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    try {
    setIsLoading(true);

    await createTransaction({
      description: description.trim(),
      amount: Number(amount),
      category: CATEGORY_MAP[activeCategory],
      date: date.trim()
    });

    // Сброс формы при успешном добавлении
    setDescription('');
    setAmount('');
    setDate('');
    setActiveCategory(null);
    setFieldErrors({});
    
    // Перезагружаем список транзакций в таблице
    await loadTransactions();

  } catch (err) {
    setError(err.message);
  } finally {
    setIsLoading(false);
  }
  };

  // Кнопка заблокирована, если идет загрузка или в форме ПРЯМО СЕЙЧАС есть ошибки/пустота
  const isAddDisabled = 
    isLoading || 
    !description.trim() || 
    !date.trim() || 
    !amount.trim() || 
    !activeCategory ||
    validateDateDynamic(date) ||
    validateAmountDynamic(amount);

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

   // 1. Открытие модалки при клике на иконку
  const openDeleteModal = (id) => {
    setTransactionToDelete(id);
  };

  // 2. Закрытие модалки при отмене
  const closeDeleteModal = () => {
    setTransactionToDelete(null);
  };

  // 3. Подтвержденное удаление из кастомного окна
  const confirmDelete = async () => {
    if (!transactionToDelete) return;
    
    const id = transactionToDelete;
    closeDeleteModal(); // Сразу закрываем окно
    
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
                        {/* Вызываем открытие модалки вместо handleDelete */}
                        <S.DeleteButton onClick={() => openDeleteModal(item.id)}>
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
        
        {/* Поле Описание */}
        <S.FormGroup>
          <S.Label>
            Описание 
            {fieldErrors.description && <S.ErrorStar>*</S.ErrorStar>}
          </S.Label>
          <S.Input 
            type="text" 
            placeholder="Введите описание" 
            value={description}
            $isError={fieldErrors.description}
            onChange={(e) => {
              const val = e.target.value;
              setDescription(val);
              // Если поле заполнили — мгновенно убираем ошибку контура
              setFieldErrors(prev => ({ ...prev, description: !val.trim() }));
            }}
            disabled={isLoading}
          />
        </S.FormGroup>

        {/* Поле Категория */}
        <S.FormGroup>
          <S.Label>
            Категория 
            {(!activeCategory || fieldErrors.category) && <S.ErrorStar>*</S.ErrorStar>}
          </S.Label>
          <S.CategoryGrid $isError={!activeCategory && fieldErrors.category}>
            {categories.map((cat) => (
              <S.CategoryButton
                key={cat.name}
                type="button"
                $active={activeCategory === cat.name}
                onClick={() => {
                  setActiveCategory(cat.name);
                  setFieldErrors(prev => ({ ...prev, category: false }));
                }}
              >
                {cat.icon}
                {cat.name}
              </S.CategoryButton>
            ))}
          </S.CategoryGrid>
        </S.FormGroup>

        {/* Поле Дата */}
        <S.FormGroup>
          <S.Label>
            Дата 
            {fieldErrors.date && <S.ErrorStar>*</S.ErrorStar>}
          </S.Label>
          <S.Input 
            type="text" 
            placeholder="Например, 6-3-2026" 
            value={date}
            $isError={fieldErrors.date}
            onChange={(e) => {
              const val = e.target.value;
              setDate(val);
              // Динамическая проверка регулярным выражением прямо во время ввода!
              setFieldErrors(prev => ({ ...prev, date: validateDateDynamic(val) }));
            }}
            disabled={isLoading}
          />
        </S.FormGroup>

        {/* Поле Сумма */}
        <S.FormGroup>
          <S.Label>
            Сумма 
            {fieldErrors.amount && <S.ErrorStar>*</S.ErrorStar>}
          </S.Label>
          <S.Input 
            type="text" 
            placeholder="Введите сумму" 
            value={amount}
            $isError={fieldErrors.amount}
            onChange={(e) => {
              const val = e.target.value;
              setAmount(val);
              // Динамическая проверка числа прямо во время ввода!
              setFieldErrors(prev => ({ ...prev, amount: validateAmountDynamic(val) }));
            }}
            disabled={isLoading}
          />
        </S.FormGroup>

        {error && <S.ErrorMessage>Ошибка сервера: {error}</S.ErrorMessage>}

        <S.SubmitButton type="submit" disabled={isAddDisabled}>
          {isLoading ? 'Добавление...' : 'Добавить новый расход'}
        </S.SubmitButton>
      </S.Form>
    </S.Card>
      </S.ContentGrid>

      {/* КАСТОМНОЕ МОДАЛЬНОЕ ОКНО УДАЛЕНИЯ */}
      {transactionToDelete && (
        <S.ModalBackdrop onClick={closeDeleteModal}>
          {/* stopPropagation не дает закрыться окну, если кликнули по самой белой карточке */}
          <S.ModalBox onClick={(e) => e.stopPropagation()}>
            <S.ModalTitle>Вы уверены, что хотите удалить эту транзакцию?</S.ModalTitle>
            <S.ModalActions>
              <S.ModalButton onClick={closeDeleteModal}>
                Отмена
              </S.ModalButton>
              <S.ModalButton $danger onClick={confirmDelete}>
                Удалить
              </S.ModalButton>
            </S.ModalActions>
          </S.ModalBox>
        </S.ModalBackdrop>
      )}
    </>
  );
}