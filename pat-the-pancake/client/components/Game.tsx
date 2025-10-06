// import { Outlet } from 'react-router'
// import confetti from 'canvas-confetti'
import { useState } from 'react'
function Game() {
  // const pancakeAudio = new Audio('clickAudio/cork-pop.wav')
  //const levelAudio = new Audio('level-reach.wav')

  const [score, setScore] = useState(0)
  const pancakeAudio = new Audio('clickAudio/cork-pop.wav')
  // const levelAudio = new Audio('level-reach.wav')

  // function confettiCeleb() {
  //   if (score % 50 === 0 && score !== 0) {
  //     confetti()
  //     levelAudio.play()
  //   }
  // }

  function handlePancakeClick() {
    pancakeAudio.play()
    if (score < 50) {
      return setScore(score + 1)
    } else if (score >= 50) {
      return setScore(score + 5)
    } else if (score >= 100) {
      return setScore(score + 20)
    } else if (score >= 150) {
      return setScore(score + 50)
    }
  }

  function handleBananaClick() {
    if (score < 50) {
      setScore(score + 5)
    } else if (score >= 50) {
      return setScore(score + 15)
    } else if (score >= 100) {
      return setScore(score + 25)
    }
  }

  function handleBlueberryClick() {
    if (score < 10) {
      return setScore(score + 5)
    } else if (score <= 10) {
      return setScore(score + 10)
    } else if (score > 50) {
      return setScore(score + 15)
    }
  }

  function handleButterClick() {
    if (score <= 20) {
      return setScore(score - 5)
    } else if (score >= 30) {
      return setScore(score - 20)
    } else if (score >= 50) {
      return setScore(score - 49)
    } else if (score >= 60) {
      return setScore(score / 5)
    } else if (score >= 150) {
      return setScore(score / 3)
    }
  }

  function handleMaplesyrupClick() {
    if (score >= 0) {
      return setScore(score - 20)
    } else if (score < 0) {
      return setScore(score - 50)
    }
  }
  return (
    <>
      <div className="game-container">
        <div>
          <h2>Score: {score} </h2>
        </div>
        <div className="image-box">
          <img
            onClick={handlePancakeClick}
            className="main-image"
            src="../../images/pancake-base.png"
            alt=""
          ></img>
        </div>
        <div className="icons">
          <div className="icon-circle">
            <img
              onClick={handleButterClick}
              className="icon"
              src="../../images/butter.png"
              alt="butter"
            ></img>
          </div>
          <div className="icon-circle">
            <img
              onClick={handleMaplesyrupClick}
              className="icon"
              src="../../images/syrup-topping.png"
              alt="syrup bottle"
            ></img>
          </div>
          <div className="icon-circle">
            <img
              onClick={handleBlueberryClick}
              className="icon"
              src="../../images/berry-topping.png"
              alt="blueberry"
            ></img>
          </div>
          <div className="icon-circle">
            <img
              onClick={handleBananaClick}
              className="icon"
              src="../../images/banana-topping.png"
              alt="banana"
            ></img>
          </div>
        </div>
      </div>
    </>
  )
}

export default Game
