import { useState, useEffect } from 'react';
import * as S from "../App.styles";

const REVERSE_CATEGORY_MAP = {
  'food': 'Еда',
  'transport': 'Транспорт',
  'housing': 'Жилье',
  'entertainment': 'Развлечения',
  'education': 'Образование',
  'other': 'Другое'
};

const CATEGORY_COLORS = {
  'Еда': '#D9B6FF',
  'Транспорт': '#FFB53D',
  'Жилье': '#6EE4FE',
  'Развлечения': '#B0AEFF',
  'Образование': '#BCEC30',
  'Другое': '#FFB9B8'
};

export default function AnalysisPage() {
  // Исправлено: правильное создание дат в JS (Июль - 6, Август - 7)
  const [startDate, setStartDate] = useState(new Date(2024, 6, 29));
  const [endDate, setEndDate] = useState(new Date(2024, 7, 4));
  
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("local_transactions");
    const transactions = saved ? JSON.parse(saved) : [];

    const categoryTotals = {
      'Еда': 0,
      'Транспорт': 0,
      'Жилье': 0,
      'Развлечения': 0,
      'Образование': 0,
      'Другое': 0
    };

    let totalSum = 0;
    let maxExpense = 0;

    transactions.forEach(item => {
      if (!item || !item.date) return;
      const parts = item.date.split(/[-.]/);
      if (parts.length < 3) return;

      const [d, m, y] = parts;
      const itemDate = new Date(Number(y), Number(m) - 1, Number(d));

      if (item.amount < 0 && startDate && endDate && itemDate >= startDate && itemDate <= endDate) {
        const russianCat = REVERSE_CATEGORY_MAP[item.category] || 'Другое';
        const absAmount = Math.abs(item.amount);
        
        if (categoryTotals[russianCat] !== undefined) {
          categoryTotals[russianCat] += absAmount;
          totalSum += absAmount;
        }
      }
    });

    Object.values(categoryTotals).forEach(val => {
      if (val > maxExpense) maxExpense = val;
    });

    const formattedData = Object.keys(categoryTotals).map(catName => {
      const value = categoryTotals[catName];
      let height = '4%';
      if (maxExpense > 0 && value > 0) {
        height = `${Math.round((value / maxExpense) * 90) + 10}%`;
      }

      return {
        name: catName,
        value: `${value.toLocaleString()} ₽`,
        height: height,
        color: CATEGORY_COLORS[catName]
      };
    });

    setTotalExpenses(totalSum);
    setChartData(formattedData);
  }, [startDate, endDate]);

  const handleDayClick = (day, month, year) => {
    const clickedDate = new Date(year, month - 1, day);
    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedDate);
      setEndDate(null);
    } else {
      if (clickedDate < startDate) {
        setStartDate(clickedDate);
      } else {
        setEndDate(clickedDate);
      }
    }
  };

  const isDateActive = (day, month, year) => {
    const checkDate = new Date(year, month - 1, day);
    if (startDate && !endDate) return checkDate.getTime() === startDate.getTime();
    if (startDate && endDate) return checkDate >= startDate && checkDate <= endDate;
    return false;
  };

  const formatDateLabel = (date) => {
    if (!date) return '...';
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const julyDays = Array.from({ length: 31 }, (_, i) => ({ 
    day: i + 1, 
    month: 7, 
    isCurrent: true 
  }));

  // Август 2024: выводим ровно 11 дней без каких-либо пустых ячеек в начале
  // (строка 1: числа 1, 2, 3, 4; строка 2: числа 5, 6, 7, 8, 9, 10, 11)
  const augustDays = Array.from({ length: 11 }, (_, i) => ({ 
    day: i + 1, 
    month: 8, 
    isCurrent: true 
  }));

  return (
    <>
      <S.Title>Анализ расходов</S.Title>
      <S.AnalysisGrid>
        <S.AnalysisCard>
          <S.CardTitle>Период</S.CardTitle>
          <S.CalendarDaysHeader>
            <span>пн</span><span>вт</span><span>ср</span><span>чт</span><span>пт</span><span>сб</span><span>вс</span>
          </S.CalendarDaysHeader>

           {/* Июль 2024 */}
          <S.CalendarMonthTitle>Июль 2024</S.CalendarMonthTitle>
          <S.CalendarGrid style={{ marginBottom: '24px' }}>
            {julyDays.map((item, idx) => {
              const isActive = isDateActive(item.day, item.month, 2024);
              return (
                <S.CalendarCell 
                  key={`july-day-${idx}`} 
                  $active={isActive}
                  onClick={() => handleDayClick(item.day, item.month, 2024)}
                  style={{ 
                    cursor: 'pointer',
                    // Если день не выбран — красим в #F4F5F6, если выбран — стиль не трогаем
                    backgroundColor: !isActive ? '#F4F5F6' : undefined,
                    border: !isActive ? 'none' : undefined,
                    color: !isActive ? '#111827' : undefined
                  }}
                >
                  {item.day}
                </S.CalendarCell>
              );
            })}
          </S.CalendarGrid>

          {/* Август 2024 */}
          <S.CalendarMonthTitle>Август 2024</S.CalendarMonthTitle>
          <S.CalendarGrid>
            {augustDays.map((item, idx) => {
              const isActive = isDateActive(item.day, item.month, 2024);
              return (
                <S.CalendarCell 
                  key={`aug-day-${idx}`} 
                  $active={isActive}
                  onClick={() => handleDayClick(item.day, item.month, 2024)}
                  style={{ 
                    cursor: 'pointer',
                    // Если день не выбран — красим в #F4F5F6, если выбран — стиль не трогаем
                    backgroundColor: !isActive ? '#F4F5F6' : undefined,
                    border: !isActive ? 'none' : undefined,
                    color: !isActive ? '#111827' : undefined
                  }}
                >
                  {item.day}
                </S.CalendarCell>
              );
            })}
          </S.CalendarGrid>
        </S.AnalysisCard>

        <S.AnalysisCard>
          <S.ChartHeader>
            <h3>{totalExpenses.toLocaleString()} ₽</h3>
            <span>
              Период: {formatDateLabel(startDate)} — {formatDateLabel(endDate)}
            </span>
          </S.ChartHeader>

          <S.ChartContainer>
            {chartData.map((bar) => (
              <S.ChartColumnWrapper key={bar.name}>
                <S.ChartBar $height={bar.height} $bgColor={bar.color}>                  
                  <S.ChartBarLabel>{bar.value}</S.ChartBarLabel>
                </S.ChartBar>                
                <S.ChartCategoryName>{bar.name}</S.ChartCategoryName>
              </S.ChartColumnWrapper>
            ))}
          </S.ChartContainer>
        </S.AnalysisCard>
      </S.AnalysisGrid>
    </>
  );
}