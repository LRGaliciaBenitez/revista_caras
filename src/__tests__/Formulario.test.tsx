import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Formulario from "../components/Formulario/Formulario";
import { ThemeProvider } from "styled-components";
import { theme } from "../styles/theme";

const renderFormulario = () =>
  render(
    <ThemeProvider theme={theme}>
      <Formulario />
    </ThemeProvider>
  );

test("renderiza los inputs y el botón", () => {
  renderFormulario();

  expect(screen.getByPlaceholderText(/nombre/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /suscribirse/i })).toBeInTheDocument();
});

test("permite escribir en los inputs", () => {
  renderFormulario();

  const nombre = screen.getByPlaceholderText(/nombre/i);
  const email = screen.getByPlaceholderText(/email/i);

  fireEvent.change(nombre, { target: { value: "Luis" } });
  fireEvent.change(email, { target: { value: "luis@test.com" } });

  expect(nombre).toHaveValue("Luis");
  expect(email).toHaveValue("luis@test.com");
});

test("el mensaje está oculto inicialmente", () => {
  renderFormulario();

  const mensaje = screen.getByText(/formulario enviado/i);

  expect(mensaje).not.toBeVisible();
});

test("muestra el mensaje cuando el formulario se envía correctamente", () => {
  renderFormulario();

  fireEvent.change(screen.getByPlaceholderText(/nombre/i), {
    target: { value: "Luis" }
  });

  fireEvent.change(screen.getByPlaceholderText(/email/i), {
    target: { value: "luis@test.com" }
  });

  fireEvent.click(screen.getByRole("button", { name: /suscribirse/i }));

  const mensaje = screen.getByText(/formulario enviado/i);

  expect(mensaje).toBeVisible();
});

