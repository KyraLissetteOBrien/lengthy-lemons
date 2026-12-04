import { useParams } from 'react-router'

export default function Details() {
  const { id } = useParams()

  return <h2 className="text-2xl font-bold">Movie ID: {id}</h2>
}