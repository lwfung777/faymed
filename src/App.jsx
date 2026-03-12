import { useEffect, useState } from 'react'
import { readExcelData } from './common/readExcelData'
import { getDisplayItems } from './common/getDisplayItems'
import { getMatchIndices } from '../../med-notes/src/app/business'

export default function App() {
  const [searchText, setSearchText] = useState('')

  const [data, setData] = useState([])
  useEffect(() => {
    readExcelData(fetch('/data.xlsx')).then(setData)
  }, [])

  const displayItems = getDisplayItems(searchText, data)

  const highlightMatches = (text, searchText) => {
    if (!text) return ''
    if (!searchText) return text
    let matchIndices = getMatchIndices(text, searchText)
    if (matchIndices.length === 0) return text
    return text.split('').map((char, index) =>
      matchIndices.includes(index) ? (
        <span key={index} className='highlight'>
          {char}
        </span>
      ) : (
        char
      ),
    )
  }

  const handleItemClick = (e) => {
    const content = e.target.parentElement.nextElementSibling
    if (!content.style.display || content.style.display === 'none') {
      content.style.display = 'block'
      content.style.maxHeight = content.scrollHeight + 'px'
    } else {
      content.style.maxHeight = 0
      setTimeout(() => {
        content.style.display = 'none'
      }, 500)
    }
  }

  return (
    <div className='app'>
      <div className='search-container'>
        <input
          id='search'
          type='text'
          placeholder='输入药品名称、别名或拼音首字母筛选...'
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className='search-input'
        />
        {searchText !== '' && (
          <button
            type='button'
            className='clear-btn'
            onClick={() => setSearchText('')}
            aria-label='清空搜索内容'
          >
            ×
          </button>
        )}
      </div>
      <div className='filter-container'>
        <ul>
          {displayItems.map((item, index) => (
            <li key={index}>
              <div className='item'>
                <div className='item-name'>
                  <span onClick={handleItemClick}>
                    {highlightMatches(item['通用名'], searchText)}
                  </span>
                  <span onClick={handleItemClick} className='alias'>
                    {item['别名/商品名/商标/厂家'] ? (
                      <>
                        （
                        {highlightMatches(
                          item['别名/商品名/商标/厂家'],
                          searchText,
                        )}
                        ）
                      </>
                    ) : (
                      ''
                    )}
                  </span>
                </div>
                <div className='item-detail'>
                  <ul>
                    <li>
                      【用法用量】
                      <br />
                      {item['用法用量']}
                    </li>
                    <li>
                      【溶媒要求】
                      <br />
                      {item['溶媒要求']}
                    </li>
                    <li>
                      【浓度要求】
                      <br />
                      {item['浓度要求']}
                    </li>
                    <li>
                      【稳定时效】
                      <br />
                      {item['稳定时效']}
                    </li>
                    <li>
                      【注意事项】
                      <br />
                      {item['注意事项']}
                    </li>
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
