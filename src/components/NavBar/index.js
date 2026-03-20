// Write your code here.
import './index.css'
/* const NavBar = ({score, topscore, isGameOver}) => (
  <nav className="navbar">
    <div className="logo-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
        alt="emoji logo"
        className="logo"
      />
      <h1 className="title">Emoji Game</h1>
    </div>

    <div className="score-container">
      {!isGameOver && <p className="score">Score: {score}</p>}
      <p className="score">Top Score: {topscore}</p>
    </div>
  </nav>
) */
const NavBar = ({score, topScore, isGameOver}) => (
  <nav className="navbar">
    <div className="logo-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
        alt="emoji logo"
        className="logo"
      />
      <h1 className="title">Emoji Game</h1>
    </div>
    {!isGameOver && (
      <div className="score-container">
        <p className="score">Score: {score}</p>
        <p className="score">Top Score: {topScore}</p>
      </div>
    )}
  </nav>
)
export default NavBar
