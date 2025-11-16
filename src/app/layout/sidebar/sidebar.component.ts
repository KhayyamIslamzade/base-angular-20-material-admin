import { Component, computed, OnInit, signal } from '@angular/core';
import { SIDEBAR_MENU } from './sidebar.menu';
import { ISidebarMenuItem } from 'src/app/core/interfaces/ISidebarMenuItem';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  standalone: false,
})
export class SidebarComponent implements OnInit {
  expanded = signal<Record<string, boolean>>({});
  visibleMenu = computed<ISidebarMenuItem[]>(() => this.filterMenuByPermission(SIDEBAR_MENU));
  constructor(private authService: AuthService) {}
  ngOnInit(): void {
    const permissions = this.authService.getPermissions();
  }

  toggleGroup(id: string) {
    const curr = this.expanded();
    this.expanded.set({ ...curr, [id]: !curr[id] });
  }
  trackById = (_: number, item: ISidebarMenuItem) => item.key;

  // 🔁 Recursively filter items by permission
  filterMenuByPermission(menu: ISidebarMenuItem[]): ISidebarMenuItem[] {
    return menu
      .map((item) => {
        // If item has children → filter them recursively
        if (item.children && item.children.length > 0) {
          const filteredChildren = this.filterMenuByPermission(item.children);

          // If no children left after filtering → hide this group
          if (filteredChildren.length === 0) {
            return null;
          }

          // Return updated group with only allowed children
          return {
            ...item,
            children: filteredChildren,
          } as ISidebarMenuItem;
        }

        // Leaf item (no children)
        // If no permissions defined → show for everyone
        if (!item.permissions || item.permissions.length === 0) {
          return item;
        }

        // Check permission via AuthService
        const hasPermission = this.authService.checkHasPermission(item.permissions);

        return hasPermission ? item : null;
      })
      .filter((x): x is ISidebarMenuItem => x !== null);
  }
}
