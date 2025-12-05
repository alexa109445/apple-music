import { Row, Col } from "react-bootstrap";
import Immagine3 from '../assets/img/2a.png';
import Immagine4 from '../assets/img/2b.png';
import Immagine5 from '../assets/img/2c.png';
import Immagine6 from '../assets/img/2d.png';
import Immagine7 from '../assets/img/2e.png';

function NuoviEpisodiRadio() {
  return (
    <div className="mt-4">
      <h4 className="mb-3">Nuovi episodi radio ›</h4>
      <Row className="g-3">
        <Col xs={4} md={2}>
          <img src={Immagine3} className="img-fluid rounded" alt="Episodio 1" />
        </Col>
        <Col xs={4} md={2}>
          <img src={Immagine4} className="img-fluid rounded" alt="Episodio 2" />
        </Col>
        <Col xs={4} md={2}>
          <img src={Immagine5} className="img-fluid rounded" alt="Episodio 3" />
        </Col>
        <Col xs={12} md={2} className="d-none d-md-block">
          <img src={Immagine6} className="img-fluid rounded" alt="Episodio 4" />
        </Col>
        <Col xs={12} md={2} className="d-none d-md-block">
          <img src={Immagine7} className="img-fluid rounded" alt="Episodio 5" />
        </Col>
      </Row>
    </div>
  );
}

export default NuoviEpisodiRadio;
