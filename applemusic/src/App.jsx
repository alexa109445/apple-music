
import BarraLaterale from "./componenti/BarraLaterale";
import IntestazioneMobile from "./componenti/IntestazioneMobile";
import BannerNovita from "./componenti/BannerNovita";
import NuoviEpisodiRadio from "./componenti/NuoviEpisodiRadio";
import NuoveUscite from "./componenti/NuoveUscite";
import AltroDaEsplorare from "./componenti/AltroDaEsplorare";
import Footer from "./componenti/Footer";
import PlayerDesktop from "./componenti/PlayerDesktop";
import PlayerMobile from "./componenti/PlayerMobile";

function App() {
  return (<>
     <PlayerDesktop></PlayerDesktop>
    <div className="bg-dark text-white min-vh-100 d-flex flex-column">
      <IntestazioneMobile />
      <div className="d-flex flex-grow-1">
        <div className="d-none d-md-block">
          <BarraLaterale />
        </div>
        <main className="flex-grow-1 p-3 pb-5">
          <BannerNovita />
          <NuoviEpisodiRadio />
          <NuoveUscite />
          <AltroDaEsplorare />
          <Footer />
        </main>
      </div>
      <PlayerMobile />
    </div>
    </>
  );
}

export default App;
