import * as S from "../App.styles";

export default function AnalysisPage() {
  const chartData = [
    {
      name: "Еда",
      value: "3 590 ₽",
      height: "80%",
      color: "#D9B6FF",
    },
    {
      name: "Транспорт",
      value: "1 835 ₽",
      height: "45%",
      color: "#FFB53D",
    },
    {
      name: "Жилье",
      value: "0 ₽",
      height: "4%",
      color: "#6EE4FE",
    },
    {
      name: "Развлечения",
      value: "1 250 ₽",
      height: "30%",
      color: "#B0AEFF",
    },
    {
      name: "Образование",
      value: "600 ₽",
      height: "18%",
      color: "#BCEC30",
    },
    {
      name: "Другое",
      value: "2 306 ₽",
      height: "55%",
      color: "#FFB9B8",
    },
  ];

  return (
    <>
      <S.Title>Анализ расходов</S.Title>
      <S.AnalysisGrid>
        {/* Левая колонка: Календарь */}
        <S.AnalysisCard>
          <S.CardTitle>Период</S.CardTitle>
          <S.CalendarDaysHeader>
            <span>пн</span>
            <span>вт</span>
            <span>ср</span>
            <span>чт</span>
            <span>пт</span>
            <span>сб</span>
            <span>вс</span>
          </S.CalendarDaysHeader>

          <S.CalendarMonthTitle>Июль 2024</S.CalendarMonthTitle>
          <S.CalendarGrid>
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
              <S.CalendarCell key={day} $active={day === 10}>
                {day}
              </S.CalendarCell>
            ))}
          </S.CalendarGrid>

          <S.CalendarMonthTitle>Август 2024</S.CalendarMonthTitle>
          <S.CalendarGrid>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            {Array.from({ length: 11 }, (_, i) => i + 1).map((day) => (
              <S.CalendarCell key={day}>{day}</S.CalendarCell>
            ))}
          </S.CalendarGrid>
        </S.AnalysisCard>

        {/* Правая колонка: График */}
        <S.AnalysisCard>
          <S.ChartHeader>
            <h3>9 581 ₽</h3>
            <span>Расходы за 10 июля 2024</span>
          </S.ChartHeader>

          <S.ChartContainer>
            {chartData.map((bar) => (
              <S.ChartColumnWrapper key={bar.name}>
                {/* 1. Столбец графика */}
                <S.ChartBar
                  style={{ height: bar.height, backgroundColor: bar.color }}
                >                  
                  <S.ChartBarLabel>{bar.value}</S.ChartBarLabel>
                </S.ChartBar>{" "}                
                <S.ChartCategoryName>{bar.name}</S.ChartCategoryName>
              </S.ChartColumnWrapper>
            ))}
          </S.ChartContainer>
        </S.AnalysisCard>
      </S.AnalysisGrid>
    </>
  );
}
