import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { searchColor } from '../apis/color'
import { Color } from '../../models/color-data'
import { useEffect } from 'react'

function SearchResults() {
  const { color } = useParams()

  const { data, isPending, isError, error } = useQuery<Color[]>({
    queryKey: ['color', color],
    queryFn: async () => {
      if (!color) {
        throw new Error('oops id wasnt caught there')
      }
      return await searchColor(color)
    },
  })
  
  useEffect(() => {
    if (data && data.length > 0 && data[0].colors.length > 0) {
      const colors = data[0].colors
      let index = 0
      document.body.style.backgroundColor = colors[index]

      const intervalId = setInterval(() => {
        index = (index + 1) % colors.length
        document.body.style.backgroundColor = colors[index]
      }, 200) // Change color every 2 seconds

      return () => {
        clearInterval(intervalId)
        document.body.style.backgroundColor = ''
      }
    }
  }, [data])
  if (isPending) {
    return <p>...Loading</p>
  }
  if (isError) {
    return (
      <div>
        {color}
        {error.message}
      </div>
    )
  }

  return (
    <div style={{                                                                                                                                                                 
      display: 'flex',                                                                                                                                                            
     flexDirection: 'column',                                                                                                                                                    
     alignItems: 'center',                                                                                                                                                       
                                                                                                                                                         
       gap: '2rem'                                                                                                                                                                 
       }}> 
      {data?.map((palette) => (
        <div key={palette.id} style={{ width: '400px', textAlign: 'center' }}>
          <h3 style ={{ color: palette.colors[0]}}>{palette.text}</h3>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-start' }}>
            {palette.colors.map((hex, i) => (
              <div
                key={i}
                style={{ 
                  width: 400, 
                  height: 400, 
                  backgroundColor: hex,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: 'bold',
                  color: 'black'
                }}
              >
                {hex}
              </div>
            ))}
          </div>
          <p>Tags: {palette.tags.join(', ')}</p>
        </div>
      ))}
    </div>
  )
}

export default SearchResults
