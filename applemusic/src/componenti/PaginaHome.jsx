import BannerNovita from "../sezioniStatiche/BannerNovita";
import NuoviEpisodiRadio from "../sezioniStatiche/NuoviEpisodiRadio";
import NuoveUscite from "../componenti/NuoveUscite";

export default function PaginaHome() {
  return (
    <div className="container-fluid contenuto-desktop">
      <BannerNovita />
      <NuoviEpisodiRadio />
      <NuoveUscite />
    </div>
  );
}
