import { Component, OnInit } from '@angular/core';
import { CursosService } from '../cursos/cursos.service';

@Component({
  selector: 'app-criar-curso',
  templateUrl: './criar-curso.component.html',
  styleUrls: ['./criar-curso.component.scss']
})
export class CriarCursoComponent implements OnInit {

  cursos: string[] = [];

  constructor(private _cursosService: CursosService) {
   }

  ngOnInit(): void {
    this.cursos = this._cursosService.getCursos();
  }

  onAddCurso(curso: string) {
    this._cursosService.addCurso(curso);
    this._cursosService.emitirCursoCriado.emit(curso)
  }

  deletarCurso(curso: string) {
    console.log(curso)
    this._cursosService.deleteCurso(curso)
    this.cursos = this._cursosService.getCursos();

  }
}
