import BarraLaterale from './components/BarraLaterale'
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import IntestazioneMobile from './components/IntestazioneMobile';
import BannerNovita from './sezioniStatiche/BannerNovita';
import NuoviEpisodiRadio from './sezioniStatiche/NuoviEpisodiRadio';


function App() {

  return (<>
<BarraLaterale></BarraLaterale>
<IntestazioneMobile></IntestazioneMobile>
<BannerNovita></BannerNovita>
<NuoviEpisodiRadio></NuoviEpisodiRadio>
</>
  )
}

export default App
