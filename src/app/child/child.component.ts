import { CommonModule } from '@angular/common';
import { Component,Input,Output,EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child',
  imports: [FormsModule,CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
    @Input() childInput: string = '';
  @Output() childOutput = new EventEmitter<string>();

  childMessage: string = '';

  sendToParent() {
    this.childOutput.emit(this.childMessage);
    this.childMessage = '';
  }

}
