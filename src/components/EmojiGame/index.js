/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}



// Write your code here.
import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'

class EmojiGame extends Component {
  state = {
    score: 0,
    topScore: 0,
    clickedEmojis: [],
    isGameOver: false,
    isWon: false,
  }
  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }
  onEmojiClick = id => {
    const {emojisList} = this.props
    const {clickedEmojis, score, topScore} = this.state
    if (clickedEmojis.includes(id)) {
      this.setState({isGameOver: true, isWon: false})
    } else {
      const newScore = score + 1
      const updatedClickedEmojis = [...clickedEmojis, id]

      if (newScore === emojisList.length) {
        this.setState({
          score: newScore,
          topScore: Math.max(newScore, topScore),
          isGameOver: true,
          isWon: true,
        })
      } else {
        this.setState({
          score: newScore,
          clickedEmojis: updatedClickedEmojis,
          topScore: Math.max(newScore, topScore),
        })
      }
    }
  }
  resetGame = () => {
    this.setState({
      score: 0,
      clickedEmojis: [],
      isGameOver: false,
      isWon: false,
    })
  }

  render() {
    const {score, topScore, isGameOver, isWon} = this.state
    const emojis = this.shuffledEmojisList()
    return (
      <div className="emoji-game">
        <NavBar score={score} topScore={topScore} isGameOver={isGameOver} />
        <div className="game-body">
          {isGameOver ? (
            <WinOrLoseCard
              isWon={isWon}
              score={score}
              topScore={topScore}
              resetGame={this.resetGame}
            />
          ) : (
            <ul className="emoji-list">
              {emojis.map(each => (
                <EmojiCard
                  key={each.id}
                  emojiDetails={each}
                  onEmojiClick={this.onEmojiClick}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}
export default EmojiGame
*/
import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    score: 0,
    topScore: 0,
    clickedEmojis: [],
    isGameOver: false,
    isWon: false,
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onEmojiClick = id => {
    const {emojisList} = this.props
    const {clickedEmojis, score, topScore} = this.state

    if (clickedEmojis.includes(id)) {
      this.setState({isGameOver: true, isWon: false})
    } else {
      const newScore = score + 1
      const updatedClickedEmojis = [...clickedEmojis, id]

      if (newScore === emojisList.length) {
        this.setState({
          score: newScore,
          topScore: Math.max(newScore, topScore),
          isGameOver: true,
          isWon: true,
        })
      } else {
        this.setState({
          score: newScore,
          clickedEmojis: updatedClickedEmojis,
          topScore: Math.max(newScore, topScore),
        })
      }
    }
  }

  resetGame = () => {
    this.setState({
      score: 0,
      clickedEmojis: [],
      isGameOver: false,
      isWon: false,
    })
  }

  render() {
    const {score, topScore, isGameOver, isWon} = this.state
    const emojis = this.shuffledEmojisList()

    return (
      <div className="emoji-game">
        <NavBar score={score} topScore={topScore} isGameOver={isGameOver} />
        <div className="game-body">
          {isGameOver ? (
            <WinOrLoseCard
              isWon={isWon}
              score={score}
              topScore={topScore}
              resetGame={this.resetGame}
            />
          ) : (
            <ul className="emoji-list">
              {emojis.map(each => (
                <EmojiCard
                  key={each.id}
                  emojiDetails={each}
                  onEmojiClick={this.onEmojiClick}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
