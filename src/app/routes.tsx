import { createBrowserRouter } from 'react-router';
import { Root } from './pages/Root';
import { Home } from './pages/Home';
import { CompanyList } from './pages/CompanyList';
import { CompanyDetail } from './pages/CompanyDetail';
import { Auth } from './pages/Auth';
import { Profile } from './pages/Profile';
import { About } from './pages/About';

export const router = createBrowserRouter([
  {
    path: '/auth',
    Component: Auth,
  },
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'category/:category', Component: CompanyList },
      { path: 'company/:companyId', Component: CompanyDetail },
      { path: 'profile', Component: Profile },
      { path: 'about', Component: About },
    ],
  },
]);
