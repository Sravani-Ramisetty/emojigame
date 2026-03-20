// Write your code here.
/* import './index.css'
const EmojiCard = ({emojiDetails, onEmojiClick}) => {
  const {id, emojiName, emojiUrl} = emojiDetails
  return (
    <li className="emoji-card">
      <button
        type="button"
        className="emoji-btn"
        onClick={() => onEmojiClick(id)}
      >
        <img src={emojiUrl} alt={emojiName} className="emoji-img" />
      </button>
    </li>
  )
}
export default EmojiCard */
import './index.css'

const EmojiCard = ({emojiDetails, onEmojiClick}) => {
  const {id, emojiName, emojiUrl} = emojiDetails

  return (
    <li className="emoji-card">
      <button
        type="button"
        className="emoji-btn"
        onClick={() => onEmojiClick(id)}
      >
        <img src={emojiUrl} alt={emojiName} className="emoji-img" />
      </button>
    </li>
  )
}

export default EmojiCard
