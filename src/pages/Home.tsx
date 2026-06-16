import { CityScene } from '../components/CityScene';
import { Header } from '../components/Header';
import { DayNightToggle } from '../components/DayNightToggle';
import { InfoPopup } from '../components/InfoPopup';
import { ControlsHint } from '../components/ControlsHint';

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden relative">
      <div className="absolute inset-0">
        <CityScene />
      </div>
      <Header />
      <DayNightToggle />
      <InfoPopup />
      <ControlsHint />
    </div>
  );
}
