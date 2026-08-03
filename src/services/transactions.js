const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Инициализируем список дефолтными данными из localStorage или массивом
function getLocalTransactions() {
  const saved = localStorage.getItem("local_transactions");
  if (saved) return JSON.parse(saved);
  
  const defaultData = [
    { id: 1, date: "6-1-2026", description: "Супермаркет 'Пятерочка'", amount: -3500, category: "food" },
    { id: 2, date: "6-2-2026", description: "Яндекс Такси", amount: -730, category: "transport" },
    { id: 3, date: "6-3-2026", description: "Аптека Вита", amount: -1200, category: "other" },
  ];
  localStorage.setItem("local_transactions", JSON.stringify(defaultData));
  return defaultData;
}

export async function getTransactions() {
  await delay(300);
  return getLocalTransactions();
}

export async function createTransaction({ description, amount, category, date }) {
  await delay(400);
  const current = getLocalTransactions();
  
  const newTransaction = {
    id: Date.now(),
    description,
    amount: Number(amount) * -1, // Переводим в расход (минус)
    category,
    date
  };
  
  const updated = [newTransaction, ...current];
  localStorage.setItem("local_transactions", JSON.stringify(updated));
  return newTransaction;
}

export async function deleteTransaction(id) {
  await delay(300);
  const current = getLocalTransactions();
  const updated = current.filter(item => item.id !== id);
  localStorage.setItem("local_transactions", JSON.stringify(updated));
  return updated;
}