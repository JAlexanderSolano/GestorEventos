import { Component, OnInit } from '@angular/core';
declare var bootstrap: any;
@Component({
  selector: 'app-event',
  standalone: false,
  templateUrl: './event.component.html',
  styleUrl: './event.component.css',
})
export class EventComponent implements OnInit {
  reservation = {
    name: '',
    last_name: '',
    email: '',
    quanty: 0,
  };
  ngOnInit(): void {}

  saveResrvation() {}
}
