import * as R from 'ramda'

export const getIndicesOfMatchedChars = (text, key) => {
  if (R.isEmpty(key)) return []
  const upperText = R.toUpper(text)
  const upperKey = R.toUpper(key)
  const keyLen = R.length(upperKey)
  const startIndex = R.indexOf(upperKey, upperText)
  return startIndex === -1 ? [] : R.range(startIndex, startIndex + keyLen)
}

