import { Vehicles } from "src/global/vehicles_enum";
import { VehiclesColors } from "src/global/vehicle_colors_enum";
import { FontFamilies } from "src/global/font_families_enum";

export interface Race {
  dictationId: string;
  dictationTitle: string;
  difficulty: string;
  dictationContent: string;

  vehicleColor: VehiclesColors;
  enableOpponents: boolean;
  stopOnError: boolean;
  enableTextFollow: boolean;

  fontSize: number;
  fontSpace: number;
  wordSpace: number;
  lineSpace: number;
  fontFamily: FontFamilies;

  opponent1Speed: number;
  opponent2Speed: number;
}
export class Race {
    fontSize: number;
    fontSpace: number;
    wordSpace: number;
    lineSpace: number;
    fontFamily: FontFamilies;
    vehicleType: Vehicles;
    vehicleColor: VehiclesColors;
    swapTextEntryPosition: boolean;
    enableTextFollow: boolean;
    targetSpeed: number;
    enableOpponents: boolean;
    opponent1Speed: number;
    opponent2Speed: number;
    stopOnError: boolean;
    stopOpponentsOnError: boolean;
    rewriteErrors: boolean;
    stopOpponentOnRewrite: boolean;
    dictationContent: string;
  
    constructor(options: Partial<Race> = {}) {
      this.fontSize = options.fontSize ?? 20;
      this.fontSpace = options.fontSpace ?? 1;
      this.wordSpace = options.wordSpace ?? 1;
      this.lineSpace = options.lineSpace ?? 1;
      this.fontFamily = options.fontFamily ?? FontFamilies.Arial;
      this.vehicleType = options.vehicleType ?? Vehicles.Car;
      this.vehicleColor = options.vehicleColor ?? VehiclesColors.Red;
      this.swapTextEntryPosition = options.swapTextEntryPosition ?? false;
      this.enableTextFollow = options.enableTextFollow ?? true;
      this.targetSpeed = options.targetSpeed ?? 10;
      this.enableOpponents = options.enableOpponents ?? true;
      this.opponent1Speed = options.opponent1Speed ?? 10;
      this.opponent2Speed = options.opponent2Speed ?? 10;
      this.stopOnError = options.stopOnError ?? false;
      this.stopOpponentsOnError = options.stopOpponentsOnError ?? false;
      this.rewriteErrors = options.rewriteErrors ?? false;
      this.stopOpponentOnRewrite = options.stopOpponentOnRewrite ?? false;
      this.dictationContent = options.dictationContent ?? "No dictation";
    }
  }
    
    
      

  