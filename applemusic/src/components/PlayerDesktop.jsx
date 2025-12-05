export default function PlayerDesktop() {
  return (
    <div className="player-desktop d-none d-md-flex">
      <div className="d-flex align-items-center gap-3">
        <div>🎵</div>
        <div>
          <strong>Titolo canzone</strong><br />
          Nome artista
        </div>
      </div>

      <div>⏮️ ▶️ ⏭️</div>
    </div>
  );
}
