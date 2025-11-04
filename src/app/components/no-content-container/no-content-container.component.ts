import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-no-content-container',
  templateUrl: './no-content-container.component.html',
  styleUrls: ['./no-content-container.component.scss'],
  standalone: false,
})
export class NoContentContainerComponent implements OnInit {
  @Input() content: string = 'dictionary.nodata';
  constructor() {}

  ngOnInit(): void {}
}
