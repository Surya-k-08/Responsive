import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  imports: [FormsModule,ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
    parentMessage: string = '';
  messageFromChild: string = '';

  onChildMessage(message: string) {
    this.messageFromChild = message;
  }

  

}
