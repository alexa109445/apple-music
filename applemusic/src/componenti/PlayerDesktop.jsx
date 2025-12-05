import { Button } from "react-bootstrap";

function PlayerDesktop() {
  return (
    <div className="d-none d-md-flex position-fixed top-0 start-0 w-100 bg-dark text-white player-desktop align-items-center justify-content-between px-3 py-2">
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-link text-white">⏮️</button>
        <button className="btn btn-link text-white">⏯️</button>
        <button className="btn btn-link text-white">⏭️</button>
        <span className="text-white ms-3">Titolo Canzone - Artista</span>
      </div>
      <div className="d-flex align-items-center gap-2">

        <input type="range" className="form-range" min="0" max="100"></input>
          <Button 
    className="btn-accedi-custom bg-danger" 
    size="sm" 
    onClick={() => {}}
  >
    Accedi
  </Button>
      </div>
    </div>
  );
}

export default PlayerDesktop;
