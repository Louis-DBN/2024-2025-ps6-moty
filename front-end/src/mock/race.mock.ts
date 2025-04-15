import { Race } from "src/models/race.model";

export const MOCK_SETTINGS : Race = {
    fontSize: 25,
    fontSpace: 3,
    lineSpace: 1.2,
    targetSpeed: 50,
    enableOpponents: true,
    opponent1Speed: 10,
    opponent2Speed: 30,
    stopOnError: false,
    stopOpponentsOnError: false,
    rewriteErrors: false,
    stopOpponentOnRewrite: false,
    dictationContent: "Test Dictée"
};