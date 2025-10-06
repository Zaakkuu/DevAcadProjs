import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import request from 'superagent'
import TicketView from '../components/TicketView'

const rootURL = new URL(`/api/v1`, document.baseURI)

export default function Ticket() {
  const { id } = useParams()
  if (!id) {
    throw new Error()
  }

  const ticket = useQuery({
    queryKey: ['ticket', id],
    queryFn: async () => {
      const data = await request.get(`${rootURL}/tickets/${id}`)
      return data.body
    },
  })

  if (ticket.isPending) {
    return <p>Loading...</p>
  }

  if (ticket.isError || !ticket.data) {
    return <p>error</p>
  }

  return <TicketView {...ticket.data} />
}
