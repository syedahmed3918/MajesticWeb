import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import LeftSection from './LeftSection';
import Navs from './Navs';
import Home from './Home';
import Services from './Services';
import Gallery from "./Gallery";
import Contact from "./Contact";
import Products from "./Products";
import Footer from "./Footer";

import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

ReactDOM.render(
  <React.StrictMode>
    <Router>
      <Navs />
      <div className="content">
        <Switch>
          <Route exact path="/" component={Home} />
          <Route exact path="/services" component={Services} />
          <Route exact path="/gallery" component={Gallery} />
          <Route exact path="/contact" component={Contact} />
          <Route exact path="/products" component={Products} />
          <Route exact path="/door" component={LeftSection} />


          {/* Add more routes for other pages */}
        </Switch>
      </div>

    </Router>
  </React.StrictMode>,
  document.getElementById('root')
);
