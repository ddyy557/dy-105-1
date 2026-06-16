import { Building } from './Building';
import { BUILDINGS_DATA } from '../data/buildings';

export function Buildings() {
  return (
    <>
      {BUILDINGS_DATA.map((building) => (
        <Building key={building.id} data={building} />
      ))}
    </>
  );
}
