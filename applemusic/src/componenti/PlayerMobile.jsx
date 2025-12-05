import { Button } from "react-bootstrap";

function PlayerMobile() {
  return (
    <div className="d-block d-md-none"> 
      <div className="w-100" style={{ height: '3px', backgroundColor: '#363636' }}></div>

      <div className="d-flex align-items-center justify-content-between px-3 flex-grow-1">
        <div className="d-flex align-items-center">
          <div
            style={{ width: "40px", height: "40px", backgroundColor: "#555", borderRadius: "4px" }}
            className="me-2"
          ></div>
        </div>

        <div>
          <Button variant="dark" className="text-white p-2 mx-2">
            <i className="bi bi-play-circle-fill fs-4"></i>
          </Button>
          <Button variant="dark" className="text-white p-2">
            <i className="bi bi-skip-forward-fill fs-5"></i>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default PlayerMobile;
