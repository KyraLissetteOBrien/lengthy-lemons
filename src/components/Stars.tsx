export default function Stars({ rating }: { rating: number }) {
  // round to the nearest half star, so 2.3 shows 2.5 and 2.2 shows 2
  const rounded = Math.round(rating * 2) / 2

  return (
    <span className="inline-flex" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        // how much of this star is filled: none, half or full
        const fill = rounded >= i + 1 ? 100 : rounded >= i + 0.5 ? 50 : 0
        return (
          <span key={i} className="relative inline-block text-gray-300">
            ★
            <span
              className="absolute top-0 left-0 overflow-hidden whitespace-nowrap text-amber-500"
              style={{ width: `${fill}%` }}
            >
              ★
            </span>
          </span>
        )
      })}
    </span>
  )
}