
import BarraLaterale from "./components/BarraLaterale";
import IntestazioneMobile from "./components/IntestazioneMobile";
import BannerNovita from "./sezioniStatiche/BannerNovita";
import NuoveUscite from "./components/NuoveUscite";
import NuoviEpisodiRadio from "./sezioniStatiche/NuoviEpisodiRadio";
import { Container, Row, Col } from "react-bootstrap";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <BarraLaterale />
      <div className="main-content" style={{ marginLeft: "200px" }}>
        <IntestazioneMobile />
        <Container fluid className="mt-3">
          <BannerNovita />
        </Container>

        <Container fluid>
          <NuoveUscite />
        </Container>

        <Container fluid>
          <NuoviEpisodiRadio />
        </Container>
        <Container>
 <Footer></Footer>
 </Container>
      </div>
    </div>
  );
}

export default App;
