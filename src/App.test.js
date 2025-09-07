import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});


// import { render, screen } from "@testing-library/react";
// import { MemoryRouter } from "react-router-dom";
// import App from "./App";

// test("renders TrendingPage by default", () => {
//   render(
//     <MemoryRouter initialEntries={["/"]}>
//       <App />
//     </MemoryRouter>
//   );

//   // Adjust text below to something that actually exists in TrendingPage
//   const trendingText = screen.getByText(/Trending/i);
//   expect(trendingText).toBeInTheDocument();
// });
