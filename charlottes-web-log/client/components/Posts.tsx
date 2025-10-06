interface Props {
  id: number
  title: string
  date: string
  commentCount: number
  paragraphs: string[]
}
function Post (props: Props) {
return (
    <div className="postContainer">
      <h3>{props.title}</h3>
      <p>ID:{props.id}</p>
      <p>Date: {props.date}</p>
      <p>Comments: {props.commentCount}</p>
      <button onClick={() => setOpen(!open)}>
        {open ? 'Hide Details' : 'Show Details'}
      </button>
      {open && (
        <div className="postDetails">
          {props.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>
      )}
    </div>
  )
}

export default Post