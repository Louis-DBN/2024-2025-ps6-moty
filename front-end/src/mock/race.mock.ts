import { Race } from "src/models/race.model";
import { Vehicles } from "src/global/vehicles_enum";
import { VehiclesColors } from "src/global/vehicle_colors_enum";
import { FontFamilies } from "src/global/font_families_enum";

export const MOCK_SETTINGS : Race = {
    fontSize: 25,
    fontSpace: 2,
    wordSpace: 2,
    lineSpace: 2,
    fontFamily: FontFamilies.BrushScriptMT,
    vehicleType: Vehicles.Car,
    vehicleColor: VehiclesColors.Orange,
    swapTextEntryPosition: true,
    enableTextFollow: true,
    targetSpeed: 15,
    enableOpponents: true,
    opponent1Speed: 12,
    opponent2Speed: 11,
    stopOnError: true,
    stopOpponentsOnError: true,
    rewriteErrors: true,
    stopOpponentOnRewrite: true,
    dictationContent: "C'était un dragon différent des autres : il détestait le feu. Mais il était incapable de " +
                        "s'empêcher d'en cracher, et partout où il allait, il dévastait tout, bien malgré lui."
};