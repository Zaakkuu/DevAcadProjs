import { Card } from '../types'
import getCardValue from '../../store.ts'

interface CustomCardProps {
  card: Card
}

export default function CustomCard({ card }: CustomCardProps) {
  const imagePath = `./images/PNG/${card.code}_processed.png`

  return (
    <div>
      <img
        key={card.code}
        src={imagePath}
        alt={`${card.value} of ${card.suit}`}
        className="custom-card"
      />
      <p>Value: {getCardValue(card)}</p>
    </div>
  )
}
