import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Beneficios from "../components/Beneficios/Beneficios";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";

const renderComponent = () =>
  render(
    <ThemeProvider theme={theme}>
      <Beneficios />
    </ThemeProvider>
  );

test("renderiza el título correctamente", () => {
  renderComponent();

  expect(
    screen.getByText(/beneficios de ser suscriptor/i)
  ).toBeInTheDocument();
});

test("renderiza las tarjetas de beneficios", () => {
  renderComponent();

  expect(screen.getByText(/contenido exclusivo/i)).toBeInTheDocument();
  expect(screen.getByText(/actualizaciones diarias/i)).toBeInTheDocument();
  expect(screen.getByText(/comunidad vip/i)).toBeInTheDocument();
  expect(screen.getByText(/descuentos y ofertas/i)).toBeInTheDocument();
});
