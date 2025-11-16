import { Component } from '@angular/core';

@Component({
  selector: 'app-property-binding',
  imports: [],
  templateUrl: './property-binding.component.html',
  styleUrl: './property-binding.component.css'
})
export class PropertyBindingComponent {
  texto = 'Texto do input';
  inputType = 'texto';
  inputDisabled = true;
  
  habilitarInput() {
    this.inputDisabled = false;
  }

  desabilitarInput() {
    this.inputDisabled = true;
  }

  InputText() {
    this.inputType = 'texto';
  }

  InputPassword() {
    this.inputType = 'password';
  }

  valorAleatorio() {
    this.texto = 'valor aleatorio';
  }

    textoInput() {
    this.texto = 'texto';
  }

  logarTexto() {
    console.log('texto: ', this.texto)
  }

  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value
    this.texto = value
  }
}
