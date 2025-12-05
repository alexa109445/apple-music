import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "../index.css";

const categorie = [
  "Esplora per genere",
  "Decenni",
  "Attività e stati d’animo",
  "Worldwide",
  "Classifiche",
  "Audio spaziale",
  "Video musicali",
  "Nuovi artisti",
  "Hit del passato"
];

function AltroDaEsplorare() {
  return (
    <Container className="mt-4">
      <h5 className="text-white mb-3">Altro da esplorare</h5>
      <Row className="g-3">
        {categorie.map((categoria, idx) => (
          <Col xs={12} md={4} key={idx}>
            <Button variant="dark" className="btn-altro w-100 text-start">
              {categoria} <span className="float-end">›</span>
            </Button>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default AltroDaEsplorare;
