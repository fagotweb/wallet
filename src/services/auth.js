import axios from "axios";

const API_URL = "https://wedev-api.sky.pro/api/user";

// Функция обработки ошибок, возвращающая промис с текстом для setError
function handleAuthError(error, type) {
  if (error.response) {
    const status = error.response.status;
    const serverMessage = error.response.data?.message;

    if (status === 400) {
      if (type === "signin") return Promise.reject(new Error("Упс! Введенные вами данные некорректны. Введите данные корректно и повторите попытку."));
      if (type === "signup") return Promise.reject(new Error("Пользователь с таким логином уже существует"));
    }
    return Promise.reject(new Error(serverMessage || "Произошла ошибка при авторизации."));
  }
  return Promise.reject(new Error("Не удалось связаться с сервером."));
}

export async function signIn(userData) {
  try {
    const data = await axios.post(API_URL + "/login", userData, {
      headers: {
        "Content-Type": "",
      },
    });
    if (data.status === 201) {
      return data.data.user;
    }
  } catch (error) {
    // Добавлен return, чтобы ошибка прокидывалась в LoginPage
    return handleAuthError(error, "signin");
  }
}

export async function signUp(userData) {
  try {
    const data = await axios.post(API_URL, userData, {
      headers: {
        "Content-Type": "",
      },
    });
    if (data.status === 201) {
      return data.data.user;
    }
  } catch (error) {
    // Добавлен return, чтобы ошибка прокидывалась в RegisterPage
    return handleAuthError(error, "signup");
  }
}

