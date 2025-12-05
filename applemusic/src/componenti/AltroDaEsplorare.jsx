
import { Container, Row, Col, Button } from "react-bootstrap";

function AltroDaEsplorare() {
  return (
    <Container className="mt-4">
      <h5 className="mb-3 text-white">Altro da esplorare</h5>

      <Row className="g-3">
        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Esplora per genere <span className="float-end">›</span>
          </Button>
        </Col>

        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Decenni <span className="float-end">›</span>
          </Button>
        </Col>

        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Attività e stati d’animo <span className="float-end">›</span>
          </Button>
        </Col>

        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Worldwide <span className="float-end">›</span>
          </Button>
        </Col>

        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Classifiche <span className="float-end">›</span>
          </Button>
        </Col>

        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Audio spaziale <span className="float-end">›</span>
          </Button>
        </Col>

        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Video musicali <span className="float-end">›</span>
          </Button>
        </Col>

        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Nuovi artisti <span className="float-end">›</span>
          </Button>
        </Col>

        <Col xs={12} md={4}>
          <Button variant="dark" className="w-100 text-start text-danger">
            Hit del passato <span className="float-end">›</span>
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default AltroDaEsplorare;
