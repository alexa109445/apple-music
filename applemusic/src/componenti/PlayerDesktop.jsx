import { Container, Button, Form, Row, Col } from 'react-bootstrap';

const PlayerDesktop = () => {
  return (
    <div className="d-none d-md-block"> 
      <Container fluid className="h-100 p-0 bg-dark">
        <Row className="h-100 w-100 align-items-center mx-0">

          <Col xs={3} className="d-flex align-items-center">
          </Col>

          <Col xs={6} className="text-center">
            <div className="d-flex justify-content-center align-items-center mb-1">
              <Button variant="dark" className="text-secondary p-2 ms-3">
                <i className="bi bi-shuffle fs-6"></i>
              </Button>
              <Button variant="dark" className="text-secondary p-2">
                <i className="bi bi-skip-backward-fill fs-5"></i>
              </Button>
              <Button variant="dark" className="text-white p-2 mx-3">
                <i className="bi bi-play-fill fs-3"></i>
              </Button>
              <Button variant="dark" className="text-secondary p-2">
                <i className="bi bi-skip-forward-fill fs-5"></i>
              </Button>
              <Button variant="dark" className="text-secondary p-2">
                <i className="bi bi-repeat fs-6"></i>
              </Button>
            </div>
          </Col>

          <Col xs={3} className="d-flex justify-content-end align-items-center pe-4">
            <Col>
              <div className="d-flex justify-content-center align-items-center">
                <i className="bi bi-apple fs-4 me-2 text-white"></i> 
              </div>
            </Col>

            <i className="bi bi-volume-up text-secondary me-2"></i>
            <Form.Range style={{ width: '100px' }} className="me-3" />

            <Button 
              className="btn-accedi-custom bg-danger" 
              size="sm"
              onClick={() => console.log('Accedi cliccato')}
            >
              Accedi
            </Button>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default PlayerDesktop;
