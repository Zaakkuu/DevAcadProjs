import recentEnteriesData from '../data/recent-entries.ts'

interface Props {
    id: number,
    name: string,
    link: string,
}
function recentEntries (props: Props) {
  return(
<div className="recentEntries"> 
    <a href={props.link}>Recent Entries:{props.name}</a>
    <p>ID:{props.id}</p>
       
    </div>

  )
}
export default recentEntries