export interface ISidebarMenuItem {
  key: string;
  label: string;
  icon?: string; // Material icon name
  route?: string; // Only for leaf items
  permissions?: string[];
  children?: ISidebarMenuItem[]; // If present → group
}
