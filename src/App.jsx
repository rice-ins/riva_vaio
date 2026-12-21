import React from 'react';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import { SnackbarProvider } from 'notistack';

import configureStore from './redux/store';
import AppRouter from './router';
import theme from './styles/theme';
import NotiHandler from './errors/NotiHandler';

const store = configureStore();

const App = () => (
  <ThemeProvider theme={theme}>
    <Provider store={store}>
      <SnackbarProvider
        preventDuplicate
        maxSnack={3}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <NotiHandler>
          <AppRouter />
        </NotiHandler>
      </SnackbarProvider>
    </Provider>
  </ThemeProvider>
);

export default App;
