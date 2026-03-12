import * as R from 'ramda'
import { getIndicesOfMatchedPy } from './getIndicesOfMatchedPy'
import { getIndicesOfMatchedChars } from './getIndicesOfMatchedChars'

const isPyMode = R.test(/^[a-zA-Z]+$/)

export const getMatchedIndices = (text, searchText) =>
  isPyMode(searchText)
    ? getIndicesOfMatchedPy(text, searchText)
    : getIndicesOfMatchedChars(text, searchText)
