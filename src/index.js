import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app/App';
import * as serviceWorker from './serviceWorker';
import '../src/config/axios.config';
import Providers from '../src/Provider';


const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Providers>
      <BrowserRouter basename="/">
        <App />
      </BrowserRouter>
    </Providers>
  </React.StrictMode>
);

serviceWorker.unregister();
