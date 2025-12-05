import BarraLaterale from './components/BarraLaterale'
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import IntestazioneMobile from './components/IntestazioneMobile';
import BannerNovita from './components/BannerNovita';


function App() {

  return (<>
<BarraLaterale></BarraLaterale>
<IntestazioneMobile></IntestazioneMobile>
<BannerNovita></BannerNovita>
</>
  )
}

export default App
