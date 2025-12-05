import { Nav} from "react-bootstrap";
import "./BarraLaterale.css";

function BarraLaterale() {
    return (
        <div className="sidebar d-none d-md-flex flex-column p-3">
       <h4 className="text-white mb-4"> Music</h4>
       <Nav className="flex-column">
       <Nav.Link className="text-white mb-3" href="Home">Home</Nav.Link>
         <Nav.Link className="text-white mb-3" href="Novità" >Novità</Nav.Link>
         <Nav.Link className="text-white mb-3" href="Radio">Radio</Nav.Link>
</Nav>
       </div>
    );
}   
export default BarraLaterale;