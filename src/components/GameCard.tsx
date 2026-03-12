import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import type { Game } from '../data/games'

interface GameCardProps {
  game: Game
}

export default function GameCard({ game }: GameCardProps) {
  return (
    <Link
      to={`/game/${game.id}`}
      className="group block bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-neon-blue transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          crossOrigin="anonymous"
        />
        <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-neon-blue">
            <Play className="w-6 h-6 text-primary-foreground fill-current ml-1" />
          </div>
        </div>
        <span className="absolute top-2 right-2 px-2 py-1 bg-accent/90 text-accent-foreground text-xs font-medium rounded">
          {game.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
          {game.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
          {game.description}
        </p>
      </div>
    </Link>
  )
}
