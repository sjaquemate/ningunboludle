function GameTile() {
  return (
    <div className="w-48 h-48 rounded-xl bg-white">
      ...
    </div>
  )
}
export default function GamesMenu() {
  return (
    <div className="flex flex-col grow items-center justify-center">
      <div className="flex flex-col gap-y-2">
        <GameTile />
        <GameTile />
      </div>

    </div>
  )
}