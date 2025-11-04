import { Component, computed, OnInit, signal } from '@angular/core';
import { SIDEBAR_MENU } from './sidebar.menu';
import { ISidebarMenuItem } from 'src/app/core/interfaces/ISidebarMenuItem';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  standalone: false,
})
export class SidebarComponent implements OnInit {
  expanded = signal<Record<string, boolean>>({});
  visibleMenu = computed<ISidebarMenuItem[]>(() => SIDEBAR_MENU);
  constructor() {}
  ngOnInit(): void {}

  toggleGroup(id: string) {
    const curr = this.expanded();
    this.expanded.set({ ...curr, [id]: !curr[id] });
  }
  trackById = (_: number, item: ISidebarMenuItem) => item.key;
}
