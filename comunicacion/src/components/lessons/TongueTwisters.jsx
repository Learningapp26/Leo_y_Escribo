import TongueTwisterCard from './TongueTwisterCard'

function TongueTwisters({ items }) {
  const single = items.length === 1

  return (
    <div className={`tongue-twister-list${single ? ' tongue-twister-list--single' : ''}`}>
      {items.map((item, index) => (
        <TongueTwisterCard key={item.id ?? index} {...item} layout={single ? 'horizontal' : 'stacked'} />
      ))}
    </div>
  )
}

export default TongueTwisters
