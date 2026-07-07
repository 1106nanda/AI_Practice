import React from 'react';
import { Switch, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// Pages
import Home from './features/home/Home';
import About from './features/about/About';
import Services from './features/services/Services';
import Contact from './features/contact/Contact';
import Careers from './features/careers/Careers';
import Blog from './features/blog/Blog';
import AdminDashboard from './features/admin/AdminDashboard';

const App: React.FC = () => {
  return (
    <Switch>
      <Route path="/admin">
        <AdminLayout>
          <Switch>
            <Route exact path="/admin" component={AdminDashboard} />
          </Switch>
        </AdminLayout>
      </Route>
      <Route path="/">
        <MainLayout>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/services" component={Services} />
            <Route path="/careers" component={Careers} />
            <Route path="/blog" component={Blog} />
            <Route path="/contact" component={Contact} />
          </Switch>
        </MainLayout>
      </Route>
    </Switch>
  );
};

export default App;
