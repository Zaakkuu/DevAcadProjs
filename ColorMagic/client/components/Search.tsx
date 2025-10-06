import { useNavigate } from 'react-router'
import { useState, useEffect } from 'react'

function Search() {
  const [formState, setFormState] = useState('')
  const [colorIndex, setColorIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const navigate = useNavigate()

  const roygbiv = [
    '#FF0000',
    '#FF8000',
    '#FFFF00',
    '#00FF00',
    '#0000FF',
    '#4B0082',
    '#8B00FF',
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setColorIndex((i) => (i + 1) % roygbiv.length)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (formState !== '') {
      navigate(`/search/${formState}`)
    } else if (selectedColor) {
      navigate(`/search/${selectedColor}`)
    }
    setFormState('')
  }
  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setFormState(event.target.value)
  }
  function handleCheckboxChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, checked } = event.target
    if (checked) {
      setSelectedColor(name)
    } else {
      setSelectedColor(null)
    }
  }

  return (
    <>
      <div>
        <h1
          style={{
            textAlign: 'center',
            fontSize: '3rem',
            margin: '2rem 0',
            fontWeight: 'bold',
          }}
        >
          ColorMagic
        </h1>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem',
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
          >
            <input
              type="text"
              name="name"
              value={formState}
              onChange={handleChange}
              placeholder="type a color"
              style={{
                backgroundColor: roygbiv[colorIndex],
                fontSize: '1.5rem',
                padding: '1rem 1.5rem',
                borderRadius: '25px',
                border: '2px solid #333',
                minWidth: '300px',
              }}
            />
            <button
              style={{
                fontSize: '1rem',
                padding: '0.5rem 7.5rem',
                borderRadius: '15px',
                border: '2px solid #333',
                minWidth: '300px',
              }}
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="checkbox-grid">
        {/* <div>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formState}
              onChange={handleChange}
              placeholder="type a color"
            />
            <button>Search</button>
          </form>
        </div> */}
        <div className="checkbox-div">
          <form onSubmit={handleSubmit}>
            <label>
              <input
                type="checkbox"
                name="red"
                checked={selectedColor === 'red'}
                onChange={handleCheckboxChange}
              />
              Red
            </label>
            <br />

            <label>
              <input
                type="checkbox"
                name="green"
                checked={selectedColor === 'green'}
                onChange={handleCheckboxChange}
              />
              Green
            </label>
            <br />

            <label>
              <input
                type="checkbox"
                name="blue"
                checked={selectedColor === 'blue'}
                onChange={handleCheckboxChange}
              />
              Blue
            </label>
            <br />
            <label>
              <input
                type="checkbox"
                name="orange"
                checked={selectedColor === 'orange'}
                onChange={handleCheckboxChange}
              />
              Red
            </label>
            <br />
            <label>
              <input
                type="checkbox"
                name="yellow"
                checked={selectedColor === 'yellow'}
                onChange={handleCheckboxChange}
              />
              yellow
            </label>
            <br />
            <label>
              <input
                type="checkbox"
                name="purple"
                checked={selectedColor === 'purle'}
                onChange={handleCheckboxChange}
              />
              purple
            </label>
            <br />
            <label>
              <input
                type="checkbox"
                name="black"
                checked={selectedColor === 'black'}
                onChange={handleCheckboxChange}
              />
              black
            </label>
            <br />
            <label>
              <input
                type="checkbox"
                name="violet"
                checked={selectedColor === 'violet'}
                onChange={handleCheckboxChange}
              />
              violet
            </label>
            <br />
            <label>
              <input
                type="checkbox"
                name="indigo"
                checked={selectedColor === 'indigo'}
                onChange={handleCheckboxChange}
              />
              indigo
            </label>
            <br />
          </form>
        </div>
      </div>
    </>
  )
}

export default Search
