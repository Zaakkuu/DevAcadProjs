import { useState } from 'react'
//if double click = black

//if single click then loop through colours

//if right click then reset black state

function Pixel() {
  const [color, setColor] = useState(getColor())
    const [locked, setLocked] = useState(false)
  // const myPixel = document.getElementsByClassName('pixel')
  function getColor() {
    return `#${Math.floor(Math.random() * 0x1000000)
      .toString(16)
      .padStart(6, '0')}`
  }
  // myPixel.addEventListener('contextmenu', function(color: strin) {
  //   color.preventDefault();
  // });
  // }
  function black() {
    setColor('#000000')
  }

  function handleClick() {
    if (locked === false) {
      setColor(getColor())
    }
  }

  function handleRightClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    setLocked(false)
    handleClick()
  }

  function handleDoubleClick() {
    setColor('#000000')
    setLocked(true)
  }



  // const handleClick = () => {
  // if (color = === '#000000') {
  // }
  // }

  // function handleClick (){
  //   if 
  // }
//get color then return it into setcolor
  return (
    <button
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onContextMenu={(event) => {
        handleRightClick(event)
      }}
      className="pixel"
      style={{ background: color }}
    ></button>
  )
}

export default Pixel
