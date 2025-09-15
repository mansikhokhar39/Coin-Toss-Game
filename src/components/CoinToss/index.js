import {Component} from 'react'
import './index.css'

class CoinToss extends Component {
  state = {isHead: true, totalScore: 0, totalHead: 0, totalTalls: 0}

  changeImage = () => {
    const tossResult = Math.floor(Math.random() * 2)

    if (tossResult === 0) {
      this.setState(prevState => ({
        isHead: true,
        totalScore: prevState.totalScore + 1,
        totalHead: prevState.totalHead + 1,
      }))
    } else if (tossResult === 1) {
      this.setState(prevState => ({
        isHead: false,
        totalScore: prevState.totalScore + 1,
        totalTalls: prevState.totalTalls + 1,
      }))
    }
  }

  render() {
    const {isHead, totalScore, totalHead, totalTalls} = this.state
    const images = isHead
      ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

    return (
      <div className="bg-container">
        <div className="white-container">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="para">Heads (or) Tails</p>
          <img alt="toss result" src={images} className="toss-img" />
          <button type="button" className="btn" onClick={this.changeImage}>
            Toss Coin
          </button>
          <div className="count-container">
            <p className="count-text">Total:{totalScore}</p>
            <p className="count-text">Heads:{totalHead}</p>
            <p className="count-text">Tails:{totalTalls}</p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
