import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-exemplos-pipes',
  templateUrl: './exemplos-pipes.component.html',
  styleUrls: ['./exemplos-pipes.component.scss']
})
export class ExemplosPipesComponent implements OnInit {
  livro = {
    titulo: 'Cristianismo puro e simples',
    rating: 4.56596,
    paginas: 280,
    preco: 44.99,
    dataLancamento: new Date(2016, 5, 23),
    url: 'https://www.amazon.com.br/dp/8578601777?lv=shuf&channelId=425&plpRedirect=mhFallback'
  }
  constructor() { }

  ngOnInit(): void {
  }

}
