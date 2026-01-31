import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculatorcomponent',
  imports: [FormsModule],
  templateUrl: './calculatorcomponent.html',
  styleUrl: './calculatorcomponent.scss',
})
export class Calculatorcomponent {

  num1!:number;
  num2!:number;
  res!:number;

  add(){
    this.res = this.num1+this.num2;
  }
  sub(){
    this.res = this.num1-this.num2;
  }
  mul(){
    this.res = this.num1*this.num2;
  }
  div(){
    this.res = this.num1/this.num2;
  }

}
