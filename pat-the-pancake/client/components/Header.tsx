interface Props {
  title: string
  link: string
}

function Header(props: Props) {
  return (
    <div className="header">
      <h1>{props.title}</h1>
    </div>
  )
}

export default Header