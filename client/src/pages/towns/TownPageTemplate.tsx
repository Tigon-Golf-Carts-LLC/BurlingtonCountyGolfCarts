import TownPage from "@/components/TownPage";

// Template function to create town-specific pages
export const createTownPage = (townName: string, townType: string) => {
  return function TownSpecificPage() {
    return <TownPage townName={townName} townType={townType} />;
  };
};

// Burlington County town page exports - 40 municipalities
export const BassRiverTPage = createTownPage("Bass River", "Township");
export const BeverlyPage = createTownPage("Beverly", "City");
export const BorderntownCityPage = createTownPage("Bordentown", "City");
export const BorderntownTPage = createTownPage("Bordentown", "Township");
export const BurlingtonCityPage = createTownPage("Burlington", "City");
export const BurlingtonTPage = createTownPage("Burlington", "Township");
export const ChesterfieldTPage = createTownPage("Chesterfield", "Township");
export const CinnaminsonTPage = createTownPage("Cinnaminson", "Township");
export const DelancoTPage = createTownPage("Delanco", "Township");
export const DelranTPage = createTownPage("Delran", "Township");
export const EastamptonTPage = createTownPage("Eastampton", "Township");
export const EdgewaterParkTPage = createTownPage("Edgewater Park", "Township");
export const EveshamTPage = createTownPage("Evesham", "Township");
export const FieldsboroPage = createTownPage("Fieldsboro", "Borough");
export const FlorenceTPage = createTownPage("Florence", "Township");
export const HainesportTPage = createTownPage("Hainesport", "Township");
export const LumbertonTPage = createTownPage("Lumberton", "Township");
export const MansfieldTPage = createTownPage("Mansfield", "Township");
export const MapleShadeTPage = createTownPage("Maple Shade", "Township");
export const MedfordTPage = createTownPage("Medford", "Township");
export const MedfordLakesPage = createTownPage("Medford Lakes", "Borough");
export const MoorestownTPage = createTownPage("Moorestown", "Township");
export const MountHollyTPage = createTownPage("Mount Holly", "Township");
export const MountLaurelTPage = createTownPage("Mount Laurel", "Township");
export const NewHanoverTPage = createTownPage("New Hanover", "Township");
export const NorthHanoverTPage = createTownPage("North Hanover", "Township");
export const PalmyraPage = createTownPage("Palmyra", "Borough");
export const PembertonPage = createTownPage("Pemberton", "Borough");
export const PembertonTPage = createTownPage("Pemberton", "Township");
export const RiversideTPage = createTownPage("Riverside", "Township");
export const RivertonPage = createTownPage("Riverton", "Borough");
export const ShamongTPage = createTownPage("Shamong", "Township");
export const SouthamptonTPage = createTownPage("Southampton", "Township");
export const SpringfieldTPage = createTownPage("Springfield", "Township");
export const TabernacleTPage = createTownPage("Tabernacle", "Township");
export const WashingtonTPage = createTownPage("Washington", "Township");
export const WestamptonTPage = createTownPage("Westampton", "Township");
export const WillingboroTPage = createTownPage("Willingboro", "Township");
export const WoodlandTPage = createTownPage("Woodland", "Township");
export const WrightstownPage = createTownPage("Wrightstown", "Borough");