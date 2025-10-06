//import { fetchCard } from "./client/apis/cards";
import { CardElement } from './models/card'

// const values = {
// ACE : 11,
// JACK: 10,
// QUEEN: 10,
// KING: 10
// }

export default function getCardValue(card: CardElement) {
  // grabs card's value and returns it
  if (card.value == 'ACE') {
    return 11 //values.ACE
  } else if (card.value == 'JACK') {
    return 10 //values.JACK
  } else if (card.value == 'QUEEN') {
    return 10 //values.QUEEN
  } else if (card.value == 'KING') {
    return 10 //values.KING
  } else {
    return card.value
  }
}
