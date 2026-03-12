import * as R from 'ramda'
import * as XLSX from 'xlsx'

const toArrayBuffer = R.invoker(0, 'arrayBuffer')

const readWorkbook = (uint8Array) => 
  XLSX.read(uint8Array, { type: 'array' })

const getFirstWorksheet = (workbook) => workbook.Sheets[workbook.SheetNames[0]]

const toJson = XLSX.utils.sheet_to_json

export const readExcelData = R.pipe(
  R.andThen(toArrayBuffer),
  R.andThen(readWorkbook),
  R.andThen(getFirstWorksheet),
  R.andThen(toJson)
)
