const TOKEN_KEY = 'auth_token';
const DEV_TOKEN = process.env.REACT_APP_DEV_TOKEN;

export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = () => {
  if (process.env.NODE_ENV === 'development' && DEV_TOKEN) {
    return DEV_TOKEN;
  }
  return localStorage.getItem(TOKEN_KEY);
};

export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const initializeDevToken = () => {
  if (process.env.NODE_ENV === 'development' && DEV_TOKEN && !localStorage.getItem(TOKEN_KEY)) {
    setToken(DEV_TOKEN);
    console.log('Development token set:', DEV_TOKEN);
  }
};