import type { FieldErrors } from '~/types/forms'

export function useFormValidation<T>() {
  const errors = shallowRef<FieldErrors<T>>({})

  function validate(fields: FieldErrors<T>) {
    errors.value = fields
    return !Object.values(fields).some(Boolean)
  }

  return { errors, validate }
}
