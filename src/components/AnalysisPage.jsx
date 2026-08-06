import { useState, useEffect, useMemo } from "react";
import { getTransactions } from "../services/transactions";
import * as S from "../App.styles";

const REVERSE_CATEGORY_MAP = {
  food: "Еда",
  transport: "Транспорт",
  housing: "Жилье",
  entertainment: "Развлечения",
  education: "Образование",
  other: "Другое",
};

const CATEGORY_COLORS = {
  Еда: "#D9B6FF",
  Транспорт: "#FFB53D",
  Жилье: "#6EE4FE",
  Развлечения: "#B0AEFF",
  Образование: "#BCEC30",
  Другое: "#FFB9B8",
};

// Функция парсинга строки дата в объект Date
const parseDateString = (dateStr) => {
  if (!dateStr) return null;
  
  const parts = dateStr.split(/\D+/); 
  if (parts.length < 3) return null;
  
  const month = Number(parts[0]) - 1; // Первый элемент — месяц (в JS от 0 до 11)
  const day = Number(parts[1]);       // Второй элемент — день
  const year = Number(parts[2]);      // Третий элемент — год
  
  return new Date(year, month, day);
};

export default function AnalysisPage() {
  // Начальные состояния оставляем null, они заполнятся автоматически из API
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [transactions, setTransactions] = useState([]);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [chartData, setChartData] = useState([]);

  // Загрузка реальных данных
  useEffect(() => {
    async function loadData() {
      try {
        const data = await getTransactions();
        setTransactions(data);

        // Ищем границы дат для инициализации календаря
        if (data && data.length > 0) {
          let minD = null;
          let maxD = null;

          data.forEach((item) => {
            const parsed = parseDateString(item?.date);
            if (!parsed) return;
            if (!minD || parsed < minD) minD = parsed;
            if (!maxD || parsed > maxD) maxD = parsed;
          });

          // Задаем дефолтный выбранный период от самой ранней до самой поздней транзакции
          if (minD) setStartDate(minD);
          if (maxD) setEndDate(maxD);
        }
      } catch (err) {
        console.error("Ошибка загрузки транзакций:", err.message);
      }
    }
    loadData();
  }, []);

  // Динамическая генерация сетки месяцев на основе транзакций
  const calendarMonths = useMemo(() => {
    if (transactions.length === 0) return [];

    // 1. Находим абсолютный минимум и максимум по датам в API
    let absoluteMin = null;
    let absoluteMax = null;

    transactions.forEach((item) => {
      const parsed = parseDateString(item?.date);
      if (!parsed) return;
      if (!absoluteMin || parsed < absoluteMin) absoluteMin = parsed;
      if (!absoluteMax || parsed > absoluteMax) absoluteMax = parsed;
    });

    if (!absoluteMin || !absoluteMax) return [];

    // 2. Строим сетку месяцев от минимального до максимального
    let current = new Date(
      absoluteMin.getFullYear(),
      absoluteMin.getMonth(),
      1,
    );
    const end = new Date(absoluteMax.getFullYear(), absoluteMax.getMonth(), 1);
    const months = [];

    while (current <= end) {
      const year = current.getFullYear();
      const month = current.getMonth();

      const monthName = current.toLocaleString("ru-RU", {
        month: "long",
        year: "numeric",
      });
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      // Сдвиг для Пн-Вс структуры (в JS 0 - это Вс, переводим к 0 - Пн, 6 - Вс)
      let firstDayOfWeek = new Date(year, month, 1).getDay();
      firstDayOfWeek = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;

      const daysArray = [];

      // Пустые ячейки в начале месяца
      for (let i = 0; i < firstDayOfWeek; i++) {
        daysArray.push({ isBlank: true });
      }

      // Дни месяца
      for (let d = 1; d <= daysInMonth; d++) {
        daysArray.push({ isBlank: false, day: d, month: month + 1, year });
      }

      months.push({
        title: monthName.charAt(0).toUpperCase() + monthName.slice(1),
        days: daysArray,
      });

      current.setMonth(current.getMonth() + 1);
    }

    return months;
  }, [transactions]);

  // Расчет графиков
  useEffect(() => {
    const categoryTotals = {
      Еда: 0,
      Транспорт: 0,
      Жилье: 0,
      Развлечения: 0,
      Образование: 0,
      Другое: 0,
    };
    let totalSum = 0;
    let maxExpense = 0;

    transactions.forEach((item) => {
      const itemDate = parseDateString(item?.date);
      if (!itemDate) return;

      if (
        item.amount < 0 &&
        startDate &&
        endDate &&
        itemDate >= startDate &&
        itemDate <= endDate
      ) {
        const russianCat = REVERSE_CATEGORY_MAP[item.category] || "Другое";
        const absAmount = Math.abs(item.amount);

        if (categoryTotals[russianCat] !== undefined) {
          categoryTotals[russianCat] += absAmount;
          totalSum += absAmount;
        }
      }
    });

    Object.values(categoryTotals).forEach((val) => {
      if (val > maxExpense) maxExpense = val;
    });

    const formattedData = Object.keys(categoryTotals).map((catName) => {
      const value = categoryTotals[catName];
      let height = "4%";
      if (maxExpense > 0 && value > 0) {
        height = `${Math.round((value / maxExpense) * 90) + 10}%`;
      }
      return {
        name: catName,
        value: `${value.toLocaleString()} ₽`,
        height,
        color: CATEGORY_COLORS[catName],
      };
    });

    setTotalExpenses(totalSum);
    setChartData(formattedData);
  }, [startDate, endDate, transactions]);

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
    if (startDate && !endDate)
      return checkDate.getTime() === startDate.getTime();
    if (startDate && endDate)
      return checkDate >= startDate && checkDate <= endDate;
    return false;
  };

  const formatDateLabel = (date) => {
    if (!date) return "...";
    return date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <>
      <S.Title>Анализ расходов</S.Title>
      <S.AnalysisGrid>
        {/* Карточка периода */}
        <S.AnalysisCard
          style={{
            height: "540px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              borderBottom: "1px solid #f3f4f6",
              paddingBottom: "12px",
              marginBottom: "16px",
            }}
          >
            <S.CardTitle style={{ marginBottom: "16px" }}>Период</S.CardTitle>
            <S.CalendarDaysHeader style={{ marginBottom: "0" }}>
              <span>пн</span>
              <span>вт</span>
              <span>ср</span>
              <span>чт</span>
              <span>пт</span>
              <span>сб</span>
              <span>вс</span>
            </S.CalendarDaysHeader>
          </div>

          <S.CalendarScrollContainer>
            {calendarMonths.map((monthData, mIdx) => (
              <div key={`month-block-${mIdx}`}>
                <S.CalendarMonthTitle>{monthData.title}</S.CalendarMonthTitle>
                <S.CalendarGrid style={{ marginBottom: "24px" }}>
                  {monthData.days.map((item, dIdx) => {
                    // Если это пустая заглушка для сдвига дней недели
                    if (item.isBlank) {
                      // Рендерим пустой div без стилей круга и фона
                      return <div key={`blank-${mIdx}-${dIdx}`} />;
                    }

                    const isActive = isDateActive(
                      item.day,
                      item.month,
                      item.year,
                    );
                    return (
                      <S.CalendarCell
                        key={`day-${item.year}-${item.month}-${item.day}`}
                        $active={isActive}
                        onClick={() =>
                          handleDayClick(item.day, item.month, item.year)
                        }
                      >
                        {item.day}
                      </S.CalendarCell>
                    );
                  })}
                </S.CalendarGrid>
              </div>
            ))}
          </S.CalendarScrollContainer>
        </S.AnalysisCard>

        {/* Правая карточка графика */}
        <S.AnalysisCard style={{ height: "540px", boxSizing: "border-box" }}>
          <S.ChartHeader>
            <h3>{totalExpenses.toLocaleString()} ₽</h3>
            <span>
              Расходы за {formatDateLabel(startDate)} —{" "}
              {formatDateLabel(endDate)}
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
