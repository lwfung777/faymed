import * as R from 'ramda'
import pinyin from 'pinyin'

// 获取拼音数组。例如：text = '银行' ==> pyArray = [['Y'], ['X', 'H']]
const getPyArray = R.partialRight(pinyin, [
  { style: pinyin.STYLE_FIRST_LETTER, heteronym: true, segment: true },
])
// 获取所有可能的读音方案
const getAllPossibleOptions = R.reduce(
  (acc, curr) => R.chain((str) => R.map(R.concat(str), curr), acc),
  [''],
)
// 获取拼音首字母集合。例如：text = '银行' ==> firstLetters = ['YH', 'YX']
export const getFirstLetters = R.ifElse(
  R.isEmpty,
  R.always([]),
  R.pipe(getPyArray, getAllPossibleOptions, R.map(R.toUpper)),
)