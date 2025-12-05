import { useEffect, useState } from "react";
import { Card, Row, Col } from "react-bootstrap";

function NuoveUscite() {
  const [canzoni, setCanzoni] = useState([]);

  useEffect(() => {
    fetch("https://striveschool-api.herokuapp.com/api/deezer/search?q=arianagrande")
      .then(res => res.json())
      .then(data => setCanzoni(data.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="mt-4">
      <h4 className="titolo-sezione">Nuove Uscite</h4>
      <Row>
        {canzoni.map((canzone, index) => (
          <Col xs={6} md={3} lg={2} className="mb-3" key={index}>
            <Card className="bg-dark text-white border-0">
              <Card.Img variant="top" src={canzone.album.cover_medium} className="card-canzone" />
              <Card.Body className="p-2">
                <Card.Title className="mb-1" style={{ fontSize: "14px" }}>{canzone.title}</Card.Title>
                <Card.Text style={{ fontSize: "12px", color: "#aaa" }}>{canzone.artist.name}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
export default NuoveUscite