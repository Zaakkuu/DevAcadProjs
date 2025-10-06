import React from "react"
interface Props {
    yourname: string
}

export default function Merry(props: Props) {
    return <h3 className="Merry-component"> Merry christmarg, {props.yourname}</h3>
}
