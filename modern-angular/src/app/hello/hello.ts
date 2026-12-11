import { Component, computed, effect, Input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-hello',
  styleUrl: './hello.scss',
  templateUrl: './hello.html',
})
export class Hello {
  protected title = 'Welcome to Modern Angular';
  protected isDisabled = false;
  protected nome = "Pablo";
  protected count = signal(0);
  protected doubleCount = computed(() => this.count() * 2)
  private readonly countLog = effect(() => {
    console.log('Count changed: ', this.count())
  })

  protected clickMe(){
    console.log('Clicou...' + this.nome);
  }

  protected incrementCount() {
    this.count.update(value => value + 1);
  }

  protected decrementCount() {
    this.count.update(value => value - 1);
  }

  protected reset() {
    this.count.set(0);
  }
}
