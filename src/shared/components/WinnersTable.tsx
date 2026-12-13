import type { Winner } from '../../domain/draw.ts'

export function WinnersTable({ winners }: { winners: Winner[] }) {
  return (
    <table className="winners">
      <thead>
        <tr>
          <th>#</th>
          <th>Número</th>
          <th>Nombre</th>
          <th>Premio</th>
        </tr>
      </thead>
      <tbody>
        {winners.map(({ participant, prize }) => (
          <tr key={prize.order}>
            <td>{prize.order}</td>
            <td>{participant.number}</td>
            <td>{participant.name}</td>
            <td>{prize.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
