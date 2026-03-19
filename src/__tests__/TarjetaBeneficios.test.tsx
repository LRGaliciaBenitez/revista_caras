import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import TarjetaBeneficios from "../components/Beneficios/TarjetaBeneficios/TarjetaBeneficios";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";

const renderComponent = () =>
  render(
    <ThemeProvider theme={theme}>
      <TarjetaBeneficios
        nameTitulo="Contenido Exclusivo"
        infoDescripcion="Accede a contenido único"
        icon="bi bi-star-fill"
      />
    </ThemeProvider>
  );

test("renderiza título y descripción", () => {
  renderComponent();

  expect(screen.getByText(/contenido exclusivo/i)).toBeInTheDocument();
  expect(screen.getByText(/accede a contenido único/i)).toBeInTheDocument();
});

test("renderiza el icono con la clase correcta", () => {
  renderComponent();

  const icono = document.querySelector("i");

  expect(icono).toBeInTheDocument();
  expect(icono).toHaveClass("bi");
  expect(icono).toHaveClass("bi-star-fill");
});
