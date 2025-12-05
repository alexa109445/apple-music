import React from "react";
import { Nav, Form, InputGroup } from "react-bootstrap";


function BarraLaterale() {
  return (
<>
      <h5 className="mb-3 d-flex align-items-center mt-2">
          <i className="bi bi-apple fs-4 me-2 text-white"></i> 
          Music
      </h5>
      <InputGroup className="mb-4">
        <InputGroup.Text style={{ backgroundColor: '#282828', borderColor: '#282828' }}>
          <i className="bi bi-search text-secondary text-danger"></i>
        </InputGroup.Text>
        <Form.Control
          placeholder="Cerca"
          style={{ backgroundColor: '#403d3dff', borderColor: '#282828' }}
        />
      </InputGroup>
      <Nav className="flex-column">
        <Nav.Link href="#" className="mb-2 text-white" style={{ backgroundColor: '#363636', borderRadius: '4px' }}>
            <i className="bi bi-box-fill me-2 fs-5 text-danger"></i>
            Novità
        </Nav.Link>

        <Nav.Link href="#" className="mb-2 text-secondary">
            <i className="bi bi-house-door-fill me-2 fs-5 text-danger"></i>
            Home
        </Nav.Link>
        <Nav.Link href="#" className="mb-2 text-secondary">
            <i className="bi bi-broadcast me-2 fs-5 text-danger"></i>
            Radio
        </Nav.Link>

      </Nav>
    </>
  );
}

export default BarraLaterale;