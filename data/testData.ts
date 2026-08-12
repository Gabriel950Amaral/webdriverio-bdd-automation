export const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user',
    password: 'invalid_password',
  },
} as const;

export const products = {
  backpack: {
    name: 'Sauce Labs Backpack',
    price: '$29.99',
  },
} as const;

export const checkoutCustomer = {
  firstName: 'Gabriel',
  lastName: 'Amaral',
  postalCode: '01310-100',
} as const;
