export const emailValidationRule = { 
  required: {value: true, message: 'Email is required'},
  pattern: {value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/, message: 'Incorrect Email format'}
}

export const passwordValidationRule = { required: {value: true, message: 'Password is required'}}

export const newPasswordValidationRule = {
  required: { value: true, message: 'Password is required' },
  minLength: { value: 6, message: 'Password must be at least 6 characters' },
}
