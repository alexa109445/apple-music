import Immagine3 from '../assets/img/1c.png'
import Immagine4 from '../assets/img/2a.png'
import Immagine5 from '../assets/img/2b.png'
import Immagine6 from '../assets/img/2c.png'
function NuoviEpisodiRadio() {
    return (
        <>
            <div className="d-flex justify-content-between align-items-center">
                <h4 className="mb3">Nuovi episodi radio</h4>
            </div>

            <div className="col-6 col-ms-3 mb-3">
                <img src={Immagine3} className="card-episdio" width={140} height={80} />
            </div>
            <div className="col-6 col-ms-3 mb-3">
                <img src={Immagine4} className="card-episdio"width={140} height={80}  />
            </div>
            <div className="col-6 col-ms-3 mb-3">
                <img src={Immagine5} className="card-episdio" width={140} height={80} />
            </div>
            <div className="col-6 col-ms-3 mb-3">
                <img src={Immagine6} className="card-episdio" width={140} height={80} />
            </div>

        </>
    )
}
export default NuoviEpisodiRadio