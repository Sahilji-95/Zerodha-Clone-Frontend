import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Hero from "../landing_page/home/Hero";

test("renders hero heading", () => {
  render(
    <MemoryRouter>
      <Hero />
    </MemoryRouter>,
  );

  const heading = screen.getByText(/Invest in everything With Shiva/i);
  expect(heading).toBeInTheDocument();
});
