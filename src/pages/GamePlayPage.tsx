import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Search, ArrowLeft, Maximize2 } from 'lucide-react'
import { games, categories } from '../data/games'
import { cn } from "../../lib/utils"


export default function GamePlayPage() {
  const { id } = useParams<{ id: string }>()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const currentGame = games.find((game) => game.id === id)

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || game.category === selectedCategory
    return matchesSearch && matchesCategory && game.id !== id
  })

  if (!currentGame) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Game khong tim thay</h1>
          <Link to="/" className="text-primary hover:underline">
            Quay ve trang chu
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Quay lai</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Game Embed */}
        <div className="lg:col-span-2">
          <div className="bg-black rounded-xl overflow-hidden border border-border">
            {/* Game Container */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              {(currentGame as any).embedUrl ? (
                <iframe
                  src={(currentGame as any).embedUrl}
                  title={currentGame.title}
                  className="w-full h-full border-none"
                  allow="autoplay; fullscreen; gamepad; accelerometer; gyroscope"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 bg-card rounded-full flex items-center justify-center border border-border">
                    <Maximize2 className="w-10 h-10 text-primary" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground mb-2">{currentGame.title}</h2>
                  <p className="text-muted-foreground text-sm mb-4">
                    Chưa cập nhật link game
                  </p>
                </div>
              )}
            </div>

            {/* Game Info Bar */}
            <div className="p-4 bg-card border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-lg font-bold text-foreground">{currentGame.title}</h1>
                  <span className="text-sm text-muted-foreground">{currentGame.category}</span>
                </div>
                <span className="px-3 py-1 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                  {currentGame.category}
                </span>
              </div>
              <p className="mt-3 text-muted-foreground text-sm">{currentGame.description}</p>
            </div>
          </div>
        </div>

        {/* Right Column - Categories & Search */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl border border-border p-4 sticky top-20">
            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tim kiem game..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="font-semibold text-foreground mb-3">Danh muc</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    !selectedCategory
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                >
                  Tat ca
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-foreground hover:bg-secondary/80'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Related Games */}
            <div>
              <h3 className="font-semibold text-foreground mb-3">
                Game khac ({filteredGames.length})
              </h3>
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {filteredGames.length > 0 ? (
                  filteredGames.map((game) => (
                    <Link
                      key={game.id}
                      to={`/game/${game.id}`}
                      className="flex gap-3 p-2 rounded-lg hover:bg-secondary transition-colors group"
                    >
                      <img
                        src={game.thumbnail}
                        alt={game.title}
                        className="w-16 h-12 object-cover rounded"
                        crossOrigin="anonymous"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-foreground group-hover:text-primary truncate transition-colors">
                          {game.title}
                        </h4>
                        <span className="text-xs text-muted-foreground">{game.category}</span>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Khong tim thay game nao
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
