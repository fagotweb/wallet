import axios from "axios";

const BASE_URL = "https://wedev-api.sky.pro/api/transactions";

function getAuthToken() {
  const savedUser = localStorage.getItem("user");
  if (!savedUser) return null;
  try {
    const user = JSON.parse(savedUser);
    return user?.token || null;
  } catch (e) {
    return null;
  }
}

function formatDate(isoString) {
  if (!isoString) return "";
  const dateObj = new Date(isoString);
  if (isNaN(dateObj.getTime())) return isoString; // Если это не дата, возвращаем как есть
  
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();
  return `${day}.${month}.${year}`;
}

export async function getTransactions() {
  const token = getAuthToken();
  try {
    const response = await axios.get(BASE_URL, {
      headers: { 
        "accept": "application/json, text/plain, */*",
        "Authorization": `Bearer ${token}` 
      }
    });
    
    const data = response.data.transactions || response.data;
    return data.map(item => ({
      id: item._id,
      description: item.description,
      amount: Number(item.sum) * -1, 
      category: String(item.category).toLowerCase(),
      date: formatDate(item.date)
    }));
  } catch (error) {
    throw new Error(error.response?.data?.message || "Не удалось загрузить список транзакций");
  }
}

export async function createTransaction(transactionData) {
  const token = getAuthToken();
  try {    
    const bodyData = {
      description: String(transactionData.description).trim(),
      sum: Math.abs(Number(transactionData.amount)),
      category: String(transactionData.category).toLowerCase().trim(),
      date: String(transactionData.date).trim()
    };

    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "accept": "application/json, text/plain, */*",
        "authorization": `Bearer ${token}`,
        "content-type": "text/plain" // Маскировка под обычный текст
      },
      body: JSON.stringify(bodyData)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || data.message || `Ошибка сервера: ${response.status}`);
    }

    return data;
  } catch (error) {
    throw new Error(error.message || "Не удалось добавить транзакцию");
  }
}

export async function deleteTransaction(id) {
  const token = getAuthToken();
  try {
    const response = await axios.delete(`${BASE_URL}/${id}`, {
      headers: { 
        "accept": "application/json, text/plain, */*",
        "Authorization": `Bearer ${token}` 
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Не удалось удалить транзакцию");
  }
}