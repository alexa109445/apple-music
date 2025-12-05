import Immagine1 from '../assets/img/1a.png';
import Immagine2 from '../assets/img/1b.png';
function BannerNovita() {
    return(<>
<div className="titolo-sezione ms-4">Novità</div>
<div className="row banner-wrapper ">
    <div className="col-12 col-md-6 mb-3">
        <img src={Immagine1} className="img-fluid banner-grande" width={140} height={80} />
        </div>
<div className="col-12 co-md-6 mb-3">
    <img src={Immagine2} className="img-fluid banner-grande"width={140} height={80} />
</div>
</div>
</>
    )}
export default BannerNovita;