import { useState, useEffect } from 'react'
import { getChampions } from '../apiClient.ts'
import { Champs } from '../../models/Champs.ts'

function App() {
  const [champions, setChampions] = useState(null as Champs | null)
  const [error, setError] = useState(null as string | null)
  const [visibleBlurb, setVisible] = useState<{[key: string]: boolean}>({})
  // useEffect cannot return a promise, so we often define
  // an async function _inside_ the useEffect call
  useEffect(() => {
    async function update() {
      try {
        const data = await getChampions()
        setChampions(data)
      } catch (err) {
        setError(String(err))
      }
    }

    update()
    // we list zero dependencies here, (i.e. an empty array) so that our
    // function is called when the component mounts first and we give no reasons why the function
    // needs to be run again
  }, [])

  //Blurb button handler (chapion ID) shows what champ is being pressed
  //Prev takes previous state and adds on the blurb when pressed. Prev stop other things from unlodaing
const handleClick = (championId: string) => {
setVisible(prev => ({
  ...prev,[championId]:true
}))
}
//Goes through the champs tags/roles and assigns them a color 
const getChampionColor = (tags: string | number[]) => {
  const tagColors = {
    'Assassin': '#000000ff',
    'Fighter': '#ff0000ff', 
    'Mage': '#9e45d1ff',
    'Marksman': '#ff8009ff',
    'Support': '#fcd861ff',
    'Tank': '#888888ff'
  }
  //returns the tagColor which is called ono later in the h3 style
  return tagColors[tags[0]] || '#000000'
}
  if (error) {
    return <p>Cannot load Champions because of:{error}</p>
  }

  if (!champions) {
    return <>Loading...</>
  }
const championArray = Object.values(champions.data)

  return (
    <ul>
      {championArray.map((champion) => (
        <li key={champion.id}>
          <h3 style={{ color: getChampionColor(champion.tags)}}>
            {champion.name} - {champion.title}
          </h3>
          {/* Blurb is untrue when loaded, && makes second part load if first is true */}
          
          <img src={`/ChampIcons/${champion.name}.png`}
            alt={champion.name} 
            />
            {visibleBlurb [champion.id] && (
            <p style={{ marginRight: '666px', fontFamily: 'cursive', fontSize: '20px', color: '#C89B3C'}}>{ champion.blurb }</p>
          )}
          {!visibleBlurb [champion.id] && (
            <button type="button" onClick={() => handleClick(champion.id)}>Blurb</button>
          )}
          <p>Champion difficulty: {champion.info.difficulty}/10</p>
          <ul id="smallText">
            <li>HP:{champion.stats.hp}</li>
            <li>AD:{champion.stats.attackdamage}</li>
            <li>ARMOR/MAGIC{champion.stats.armor}/{champion.stats.spellblock}</li>
              </ul>
        </li>
      ))}
    </ul>
  )
}

export default App
