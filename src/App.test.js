import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders app brand and hero heading', () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  expect(screen.getByText(/pvp furniture/i)).toBeInTheDocument();
  expect(
    screen.getByText(/modern interior design studio/i)
  ).toBeInTheDocument();
});
