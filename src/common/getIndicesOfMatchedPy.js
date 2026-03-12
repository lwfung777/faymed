import * as R from 'ramda'
import { getFirstLetters } from './getFirstLetters'

export const getIndicesOfMatchedPy = (text, pyKey) => {
  if (R.isEmpty(pyKey)) return []
  
  const upperKey = R.toUpper(pyKey)
  const keyLen = R.length(upperKey)
  const lettersArray = getFirstLetters(text)
  const matchedLetters = R.filter(R.includes(upperKey), lettersArray)

  if (R.isEmpty(matchedLetters)) return []
  const thatMathedLetters = matchedLetters[0]
  const startIndex = R.indexOf(upperKey, thatMathedLetters)
  return R.range(startIndex, startIndex + keyLen)
}
