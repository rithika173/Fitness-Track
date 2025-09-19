const TOKEN_KEY = 'ft_jwt';
const USER_KEY = 'ft_user';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getCurrentUser() {
  const raw = localStorage.getItem(USER_KEY);
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export async function signup({ name, email, password }) {
  const fakeToken = `fake.${btoa(email)}.token`;
  const user = { id: Date.now().toString(), name, email };
  localStorage.setItem(TOKEN_KEY, fakeToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return { token: fakeToken, user };
}

export async function login({ email, password }) {
  const name = email.split('@')[0];
  const fakeToken = `fake.${btoa(email)}.token`;
  const user = { id: Date.now().toString(), name, email };
  localStorage.setItem(TOKEN_KEY, fakeToken);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return { token: fakeToken, user };
}


