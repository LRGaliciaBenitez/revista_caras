import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Testimonios from "../components/Testimonios/Testimonios";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";

const renderComponent = () =>
  render(
    <ThemeProvider theme={theme}>
      <Testimonios />
    </ThemeProvider>
  );

test("renderiza el título de testimonios", () => {
  renderComponent();

  expect(
    screen.getByText(/lo que dicen nuestros lectores/i)
  ).toBeInTheDocument();
});

test("renderiza los testimonios de usuarios", () => {
  renderComponent();

  expect(screen.getByText(/Luis Garcia/i)).toBeInTheDocument();
  expect(screen.getByText(/Ana Martinez/i)).toBeInTheDocument();
  expect(screen.getByText(/Carlos Lopez/i)).toBeInTheDocument();
});
