import { Directive, HostListener, ElementRef, Renderer2, HostBinding} from '@angular/core';

@Directive({
  selector: '[highlightMouse]'
})
export class HighlightMouseDirective {
  @HostListener('mouseenter') onMouseOver() {
    // this._renderer.setStyle(
    //   this._elementRef.nativeElement,
    //   'background-color',
    //   'red'
    // )
    this.backgroundColor = 'orange';
  }

  @HostListener('mouseleave') onMouseLeave() {
    // this._renderer.setStyle(
    //   this._elementRef.nativeElement,
    //   'background-color',
    //   'white'
    // )
    this.backgroundColor = 'green'
  }

  @HostBinding('style.backgroundColor') backgroundColor!: string;

constructor(private _elementRef: ElementRef, private _renderer: Renderer2) {

}

}
