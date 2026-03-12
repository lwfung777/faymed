import * as R from 'ramda'
import { getFirstLetters } from './getFirstLetters'

const getName = R.prop('通用名')
const getAlias = R.pipe(R.prop('别名/商品名/商标/厂家'), R.defaultTo(''))
const getNamePy = R.pipe(getName, getFirstLetters)
const getAliasPy = R.pipe(getAlias, getFirstLetters)

const matchCharsToName = R.curry((chars, item) =>
  R.includes(chars, getName(item)),
)
const matchCharsToAlias = R.curry((chars, item) =>
  R.includes(chars, getAlias(item)),
)
const matchPyToName = R.curry((py, item) =>
  R.isNotNil(R.find(R.includes(py), getNamePy(item))),
)
const matchPyToAlias = R.curry((py, item) =>
  R.isNotNil(R.find(R.includes(py), getAliasPy(item))),
)

export const getDisplayItems = (searchText, data) => {
  if (searchText === '') return data
  const queryChars = R.trim(searchText)
  const queryPy = R.toUpper(queryChars)
  return R.filter(
    (item) =>
      R.anyPass([
        matchCharsToName(queryChars),
        matchCharsToAlias(queryChars),
        matchPyToName(queryPy),
        matchPyToAlias(queryPy),
      ])(item),
    data,
  )
}
