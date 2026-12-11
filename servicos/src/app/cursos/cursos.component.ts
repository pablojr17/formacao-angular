import { Component, OnInit } from '@angular/core';
import { CursosService } from './cursos.service';

@Component({
  selector: 'app-cursos',
  templateUrl: './cursos.component.html',
  styleUrls: ['./cursos.component.scss']
})
export class CursosComponent implements OnInit {
  cursos: string[] = [];
  curso = ''

  constructor(private _cursosService: CursosService) {
   }

  ngOnInit(): void {
    this.cursos = this._cursosService.getCursos();

    this._cursosService.emitirCursoCriado.subscribe(
      (curso: any) => this.curso = curso  )
  }

}
