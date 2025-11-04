export const ACCOUNT_URLS = {
  SIGN_IN_URL: '/account/sign-in',
  REGISTER_URL: '/account/sign-up',
  REFRESH_TOKEN_URL: '/account/refresh-token',
  ME_URL: '/account/me',
  GET_COMPANIES_URL: '/account/get-companies',
  GET_PERMISSIONS_URL: '/account/get-permissions',
  CHANGE_PASSWORD_URL: '/account/change-password',
  UPDATE_INFORMATION_URL: '/account/update-information',
  CONFIRM_EMAIL_URL: '/account/confirm-email',
  FORGOT_PASSWORD_URL: '/account/forgot-password',
};
export const USER_URLS = {
  GET_URL: (id: string) => `/user/${id}`,
  GET_ALL_URL: '/user',
  CREATE_URL: '/user',
  UPDATE_URL: '/user',
  DELETE_URL: (id: string) => `/user/${id}`,
  CHANGE_PASSWORD_URl: (id: string) => `/user/${id}/change-password`,
};
export const ROLE_URLS = {
  GET_URL: (id: string) => `/role/${id}`,
  GET_ALL_URL: '/role',
  CREATE_URL: '/role',
  UPDATE_URL: '/role',
  DELETE_URL: (id: string) => `/role/${id}`,
};

export const PERMISSION_URLS = {
  GET_PERMISSION_URL: '/permission',
  GET_DIRECTIVE_PERMISSION_URL: '/permission/directivepermissions',
};
