// Write your code here
import './index.css'

const TabItem = props => {
  const {tabDetails, isActive, setActiveTab} = props
  const {tabId, displayText} = tabDetails
  const onclickTab = () => {
    setActiveTab(tabId)
  }
  return (
    <li>
      <button
        className={`tab-button ${isActive ? 'active-tab' : ''}`}
        onClick={onclickTab}
      >
        {displayText}
      </button>
    </li>
  )
}
export default TabItem
