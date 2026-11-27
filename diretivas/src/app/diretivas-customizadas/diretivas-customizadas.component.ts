import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-diretivas-customizadas',
  templateUrl: './diretivas-customizadas.component.html',
  styleUrls: ['./diretivas-customizadas.component.scss']
})
export class DiretivasCustomizadasComponent implements OnInit {
  cursos: string[] = ['Angular'];
  mostrarCursos = false;
  constructor() { }

  ngOnInit(): void {
  }

  mostrarEsconder() {
    this.mostrarCursos = !this.mostrarCursos
  }

}
