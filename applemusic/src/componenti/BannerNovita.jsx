import Immagine1 from '../assets/img/1a.png';
import Immagine2 from '../assets/img/1b.png';

function BannerNovita() {
  return (
    <div>
      <h2 className="ms-2 ms-md-0 ">Novità</h2>
      <div className="row g-3 mt-2">
        <div className="col-12 col-md-6">
          <p className="fw-bold mb-1">Nova stazione radio</p>
          <p>Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill</p>
          <img src={Immagine1} className="img-fluid rounded" alt="Novità 1" />
        </div>
        <div className="col-12 col-md-6 mt-4">
     <p className="fw-bold">Nova stazione radio</p>
          <p>Ecco la nuova casa della musica latina</p>
          <img src={Immagine2} className="img-fluid rounded" alt="Novità 2" />
        </div>
      </div>
    </div>
  );
}

export default BannerNovita;
