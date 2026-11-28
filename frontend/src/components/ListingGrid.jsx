import ListingCard from './ListingCard'
import Reveal from './ui/Reveal'

const SkeletonCard = () => (
  <div className="card animate-pulse overflow-hidden">
    <div className="h-52 bg-violet-100" />
    <div className="space-y-3 p-4">
      <div className="h-5 w-3/4 rounded bg-violet-100" />
      <div className="h-4 w-1/2 rounded bg-violet-100" />
    </div>
  </div>
)

export default function ListingGrid({ listings, loading, onHover, columns = 'sm:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div className={`grid gap-6 ${columns}`}>
      {loading
        ? Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)
        : listings.map((listing, i) => (
            // min-w-0 stops the card carousel from stretching the grid
            <Reveal key={listing.id} delay={(i % 3) * 0.08} className="min-w-0">
              <ListingCard listing={listing} onHover={onHover} />
            </Reveal>
          ))}
    </div>
  )
}
