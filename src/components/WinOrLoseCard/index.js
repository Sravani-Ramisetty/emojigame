/* Write your code here.

 const WinOrLoseCard = ({isWon, score, topScore, resetGame}) => {
  const imgUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
  const resultText = isWon ? 'You Won' : 'You Lose'
  const scoreLabel = isWon ? 'Best Score' : 'Score'
  const totalEmojis=12
  return (
    <div className="result-card">
      <div className="result-text">
        <h1 className="result-heading">{resultText}</h1>
        <p className="score-label">{scoreLabel}</p>
        <p className="score-value">{isWon? `${score}/${totalEmojis}` : score}</p>
        <button type="button" className="play-again-btn" onClick={resetGame}>
          Play Again
        </button>
      </div>
      <img src={imgUrl} alt="win or lose" className="result-img" />
    </div>
  )
}
 */
import './index.css'

const WinOrLoseCard = ({isWon, score, topScore, resetGame}) => {
  const imgUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const resultText = isWon ? 'You Won' : 'You Lose'
  const scoreLabel = isWon ? 'Best Score' : 'Score'
  const totalEmojis = 12 // fixed total count

  return (
    <div className="result-card">
      <div className="result-text">
        <h1 className="result-heading">{resultText}</h1>
        <p className="score-label">{scoreLabel}</p>
        <p className="score-value">
          {isWon ? `${score}/${totalEmojis}` : score}
        </p>
        <button type="button" className="play-again-btn" onClick={resetGame}>
          Play Again
        </button>
      </div>
      <img src={imgUrl} alt="win or lose" className="result-img" />
    </div>
  )
}
export default WinOrLoseCard
