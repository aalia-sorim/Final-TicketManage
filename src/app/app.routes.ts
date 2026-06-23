import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(m => m.Login)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register')
        .then(m => m.Register)
  },
  
  {
  path: 'forgot-password',
  loadComponent: () =>
    import('./features/auth/forgot-password/forgot-password')
      .then(m => m.ForgotPassword)
  },
  {
  path: 'dashboard',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/dashboard/dashboard')
      .then(m => m.Dashboard)
},
{
  path: 'create-ticket',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/tickets/create-ticket/create-ticket')
      .then(m => m.CreateTicket)
},

{
  path: 'tickets',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/tickets/ticket-list/ticket-list')
      .then(m => m.TicketList)
},

{
  path: 'ticket-details',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/tickets/ticket-details/ticket-details')
      .then(m => m.TicketDetails)
},
{
  path: 'update-ticket',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/tickets/update-ticket/update-ticket')
      .then(m => m.UpdateTicket)
},
{
  path: 'assign-ticket',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/assignments/assign-ticket/assign-ticket')
      .then(m => m.AssignTicket)
},
{
  path: 'users',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/users/users-list/users-list')
      .then(m => m.UsersList)
},

{
  path: 'user-management',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/users/user-management/user-management')
      .then(m => m.UserManagement)
},
{
  path: 'dashboard-report',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/reports/dashboard-report/dashboard-report')
      .then(m => m.DashboardReport)
},

{
  path: 'priority-report',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/reports/priority-report/priority-report')
      .then(m => m.PriorityReport)
},

{
  path: 'performance-report',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/reports/performance-report/performance-report')
      .then(m => m.PerformanceReport)
},
{
  path: 'reports',
  redirectTo: 'dashboard-report',
  pathMatch: 'full'
},
  {
    path: '**',
    redirectTo: 'login'
  }

];
