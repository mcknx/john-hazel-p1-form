export type FormData = {
  firstName: string
  lastName: string
  email: string
  presetAmount: number | null
  customAmount: string
  message: string
}

export const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  presetAmount: null,
  customAmount: '',
  message: '',
}
