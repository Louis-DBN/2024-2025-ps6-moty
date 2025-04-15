export class Race {
    fontSize: number;
    fontSpace: number;
    lineSpace: number;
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
      this.lineSpace = options.lineSpace ?? 1;
      this.targetSpeed = options.targetSpeed ?? 20;
      this.enableOpponents = options.enableOpponents ?? true;
      this.opponent1Speed = options.opponent1Speed ?? 20;
      this.opponent2Speed = options.opponent2Speed ?? 20;
      this.stopOnError = options.stopOnError ?? false;
      this.stopOpponentsOnError = options.stopOpponentsOnError ?? false;
      this.rewriteErrors = options.rewriteErrors ?? false;
      this.stopOpponentOnRewrite = options.stopOpponentOnRewrite ?? false;
      this.dictationContent = options.dictationContent ?? "No dictation";
    }
  }
  