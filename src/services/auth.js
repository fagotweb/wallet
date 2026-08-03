const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function signIn({ login, password }) {
  await delay(600); 

  if (!login.trim() || !password.trim()) {
    throw new Error("Логин и пароль не могут быть пустыми");
  }

  // Пускаем под admin/admin или любым паролем 123456
  if (password === "123456" || (login === "admin" && password === "admin")) {
    return {
      id: 777,
      login: login,
      name: "Тестовый Пользователь",
      token: "mock-jwt-token-secured-12345" // Этот токен запишется в localStorage
    };
  }

  throw new Error("Неверный логин или пароль");
}

export async function signUp({ name, login, password }) {
  await delay(600);

  if (!name.trim() || !login.trim() || !password.trim()) {
    throw new Error("Все поля должны быть заполнены");
  }

  if (password.length < 4) {
    throw new Error("Пароль должен быть не менее 4 символов");
  }

  if (login === "zazaza") {
    throw new Error("Пользователь с таким логином уже существует");
  }

  return {
    id: Date.now(),
    login: login,
    name: name,
    token: "mock-jwt-token-secured-12345"
  };
}