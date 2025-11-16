import { ISidebarMenuItem } from 'src/app/core/interfaces/ISidebarMenuItem';

export const SIDEBAR_MENU: ISidebarMenuItem[] = [
  {
    key: 'blankPage',
    label: 'Blank Page',
    icon: 'home',
    route: '/panel/blank-page',
  },
  {
    key: 'identityManagement',
    label: 'Identity management',
    children: [
      {
        key: 'roles',
        label: 'Roles',
        icon: 'home',
        route: '/panel/role-manager',
        permissions: ['role_list'],
      },
      {
        key: 'users',
        label: 'Users',
        icon: 'home',
        route: '/panel/user-manager',
        permissions: ['user_list'],
      },
    ],
  },
];
