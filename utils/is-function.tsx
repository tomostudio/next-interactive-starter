/** Type guard — dipakai untuk mempersempit tipe sebelum sebuah nilai dipanggil. */
const isFunction = (
  functionToCheck: unknown,
): functionToCheck is (...args: never[]) => unknown => {
  return (
    Boolean(functionToCheck) &&
    {}.toString.call(functionToCheck) === "[object Function]"
  )
}

export default isFunction
