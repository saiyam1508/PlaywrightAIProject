export const AUTOMATION_EXERCISE_API_BASE_URL =
  'https://automationexercise.com/api';

export const ROUTES = {
  productsList: `${AUTOMATION_EXERCISE_API_BASE_URL}/productsList`,
  brandsList: `${AUTOMATION_EXERCISE_API_BASE_URL}/brandsList`,
  searchProduct: `${AUTOMATION_EXERCISE_API_BASE_URL}/searchProduct`,
  verifyLogin: `${AUTOMATION_EXERCISE_API_BASE_URL}/verifyLogin`,
  createAccount: `${AUTOMATION_EXERCISE_API_BASE_URL}/createAccount`,
  deleteAccount: `${AUTOMATION_EXERCISE_API_BASE_URL}/deleteAccount`,
  updateAccount: `${AUTOMATION_EXERCISE_API_BASE_URL}/updateAccount`,
  getUserDetailByEmail: `${AUTOMATION_EXERCISE_API_BASE_URL}/getUserDetailByEmail`,
} as const;

