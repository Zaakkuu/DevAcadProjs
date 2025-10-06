interface Props{
 text: string
}

function Subtitle (prop: Props) {
 return (
 <h2>
    {prop.text}
 </h2>
 )
 
}


export default Subtitle