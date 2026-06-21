import { MenuItem } from '../../shared/models/menu-item.model';

export const MENU_ITEMS: MenuItem[] = [
  {
    label: 'Dashboard',
    icon: 'bi bi-speedometer2',
    route: '/dashboard',
    roles: [
      'ROLE_ADMIN',
      'ROLE_MANAGER',
      'ROLE_EMPLOYEE',
      'ROLE_CUSTOMER'
    ]
  },

  {
    label: 'Accounts',
    icon: 'bi bi-bank',
    route: '/accounts',
    roles: [
      'ROLE_ADMIN',
      'ROLE_MANAGER',
      'ROLE_EMPLOYEE',
      'ROLE_CUSTOMER'
    ]
  },

  {
    label: 'Transactions',
    icon: 'bi bi-arrow-left-right',
    route: '/transactions',
    roles: [
      'ROLE_ADMIN',
      'ROLE_MANAGER',
      'ROLE_CUSTOMER'
    ]
  },

  {
    label: 'Beneficiaries',
    icon: 'bi bi-people',
    route: '/beneficiaries',
    roles: [
      'ROLE_CUSTOMER',
      'ROLE_MANAGER',
      'ROLE_EMPLOYEE',
      'ROLE_ADMIN'
    ]
  },

  {
    label: 'Loans',
    icon: 'bi bi-cash-stack',
    route: '/loans',
    roles: [
      'ROLE_ADMIN',
      'ROLE_MANAGER',
      'ROLE_CUSTOMER',
      'ROLE_EMPLOYEE'
    ]
  },

  {
    label: 'Statements',
    icon: 'bi bi-file-earmark-text',
    route: '/statements',
    roles: [
      'ROLE_ADMIN',
      'ROLE_MANAGER',
      'ROLE_EMPLOYEE',
      'ROLE_CUSTOMER'
    ]
  },

  {
    label: 'Profile',
    icon: 'bi bi-person',
    route: '/profile',
    roles: [
      'ROLE_CUSTOMER'
    ]
  },

  {
    label: 'Users',
    icon: 'bi bi-person-gear',
    route: '/users',
    roles: [
      'ROLE_ADMIN',
      'ROLE_EMPLOYEE'
    ]
  },

  {
    label: 'Roles',
    icon: 'bi bi-shield-lock',
    route: '/roles',
    roles: [
      'ROLE_ADMIN'
    ]
  },

  {
    label: 'Branches',
    icon: 'bi bi-building',
    route: '/branches',
    roles: [
      'ROLE_ADMIN',
      'ROLE_MANAGER'
    ]
  },

  {
  label: 'Loan Review',
  icon: 'bi bi-check2-square',
  route: '/loan-review',
  roles: [
    'ROLE_MANAGER',
    'ROLE_ADMIN'
  ]
}
];