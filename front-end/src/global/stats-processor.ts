import { RaceStatistics, RaceStep } from "src/models/race-statistics.model"

export class StatsProcessor {

    getFormattedDate(rs:RaceStatistics) : string {
        return this.formatDate(rs.date);
    }

    formatDate(date:Date) : string {
        return new Date(date).toLocaleString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    computeTotalTimeMs(rs:RaceStatistics):number {
        let timeSum:number = 0
        for (let step of rs.steps) {
        timeSum += step.playerTimerMs;
        }
        return timeSum;
    }

    computeTotalNbWords(rs:RaceStatistics):number {
        return rs.raceContent.split(" ").length;
    }

    computeTotalWpmSpeed(rs:RaceStatistics):number {
        return this.computeTotalNbWords(rs) / (this.computeTotalTimeMs(rs)/(1000*60)) // We put the time in minutes
    }

    computeStepWpmSpeed(step:RaceStep):number {
        return step.nbOfWords / (step.playerTimerMs/(1000*60)) // We put the time in minutes
    }

    computeTotalNumberOfErrors(rs:RaceStatistics):number {
        let errorSum:number = 0;
        for (let step of rs.steps) {
            errorSum += step.nbOfErrors;
        }
        return errorSum;
    }

    computeAccuracy(rs:RaceStatistics):number {
        return ((this.computeTotalNbWords(rs) - this.computeTotalNumberOfErrors(rs))/ this.computeTotalNbWords(rs)) * 100;
    }

    msToMinutes(timeMs: number): string {
        const minutes = Math.floor(timeMs / 60000);
        const seconds = Math.floor((timeMs % 60000) / 1000);
        const milliseconds = Math.floor(timeMs % 1000);

        const paddedSeconds = seconds.toString().padStart(2, '0');
        const paddedMilliseconds = milliseconds.toString().padStart(3, '0');

        return `${minutes}:${paddedSeconds}.${paddedMilliseconds}`;
    }

    private wpmToMs(rs:RaceStatistics, wpm:number):number {
        return this.computeTotalNbWords(rs) / (wpm/60) * 1000
    }

    computeObjectiveTimerMs(rs:RaceStatistics): number {
        return this.wpmToMs(rs, rs.objectiveWpm);
    }

    getObjectiveTimerMinutes(rs:RaceStatistics):string {
        return this.msToMinutes(this.computeObjectiveTimerMs(rs));
    }

    computeMinimumTimerMs(rs:RaceStatistics): number {
        return this.wpmToMs(rs, rs.minimumWpm);
    }

    getMinimumTimerMinutes(rs:RaceStatistics):string {
        return this.msToMinutes(this.computeMinimumTimerMs(rs));
    }

    getPlayerTimerMinutes(rs:RaceStatistics):string {
        return this.msToMinutes(this.computeTotalTimeMs(rs));
    }

   
}