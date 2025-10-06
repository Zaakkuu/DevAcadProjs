import { getItems, getWelcome } from '../apiClient.ts'
import { useQuery } from '@tanstack/react-query'
import { ItemsData } from '../../models/items.ts'

function App() {
  const {
    data: welcome,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['welcome'],
    queryFn: () => getWelcome(),
  })

  const {
    data: items,
    isPending: itemsPending,
    isError: itemsError,
  } = useQuery <ItemsData>({
    queryKey:['items'],
    queryFn: () => getItems(),
  })

  if (isPending || itemsPending) {
    return <p>Soo umm.. Weather AmIRight?</p>
  }

 if (isError || itemsError) {
  return <p>There was an error</p>;
}

return (
  
  <>
    <h1>{welcome.statement}</h1>
    <h2>League of Legends Items</h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', background: '#515151' }}>
      <h3>Finished Items</h3>
      {Object.entries(items.data)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
        .filter(([id, item]) => item.gold.total >= 2200)
        .map(([id, item]) => (
          <div key={id}>
            <img
              src={`https://ddragon.leagueoflegends.com/cdn/15.16.1/img/item/${item.image.full}`}
              alt={item.name}
              style={{ width: '64px', height: '64px' }}
            />
            <h3 style= {{color:'#e2e2e2'}}>{item.name}</h3>
            <p>{item.plaintext}</p>
            <p style= {{color: '#ffca1e'}}>Gold: {item.gold.total}</p>
         
          </div>
        ))}
    </div>
    <h3>Components & Others</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(75px, 1fr))', gap: '10px', background: '#515151' }}>
  {Object.entries(items.data)
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              .filter(([id, item]) => item.gold.total < 2200 )
               .filter(([id, item]) => !item.tags.includes('Boots'))
               .filter(([id, item]) => !item.tags.includes('Vision'))
               .filter(([id, item]) => !item.tags.includes('Consumable'))
              .filter(([id, item]) => item.gold.total > 0 )
              .map(([id, item]) => (
                <div key={id}>
                  <img
                    src={`https://ddragon.leagueoflegends.com/cdn/15.16.1/img/item/${item.image.full}`}
                    alt={item.name}
                    style={{ width: '32px', height: '32px' }}
                  />
                  <p style= {{fontSize: '12px', color: '#e2e2e2'}}>{item.name}</p>
                  <p style= {{fontSize: '12px', color: '#ffca1e'}}>{item.gold.total}G</p>
                </div>
              ))}
              </div>
  </>
  
);
}

export default App
