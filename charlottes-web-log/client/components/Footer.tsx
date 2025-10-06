interface Props{
 copyright: number,
 author: string
}
function Footer (props: Props){
  return(
    <div>
      <h1 className="Footing">
        From{props.author},{props.copyright}
      </h1>

    </div>
  )
}

export default Footer