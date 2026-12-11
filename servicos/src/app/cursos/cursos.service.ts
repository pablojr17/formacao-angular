import { EventEmitter, Injectable } from "@angular/core";
import { LogService } from "../shared/log.service";

@Injectable()
export class CursosService {
  emitirCursoCriado = new EventEmitter<string>();
  private cursos: string[] = ['Angular', 'Java']

  constructor(private _logService: LogService){}

  getCursos() {
    this._logService.consoleLog('Obtendo lista de cursos.')
    return this.cursos
  }

  addCurso(curso: string){
    this._logService.consoleLog('Criando um novo curso.')

    this.cursos.push(curso);
    this.emitirCursoCriado.emit();
  }

deleteCurso(curso: string) {
  this._logService.consoleLog(`Deletando curso ${curso}`)
  this.cursos = this.cursos.filter(c => c !== curso);
}

}
