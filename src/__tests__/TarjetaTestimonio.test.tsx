import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import TarjetaTestimonio from "../components/Testimonios/TarjetaTesminio/TarjetaTestimonio";

test("renderiza nombre y testimonio", () => {
  render(
    <TarjetaTestimonio
      srcImg="test.jpg"
      nombre="Luis"
      testimonio="Gran revista"
    />
  );

  expect(screen.getByText("Luis")).toBeInTheDocument();
  expect(screen.getByText("Gran revista")).toBeInTheDocument();
});

test("renderiza la imagen", () => {
  render(
    <TarjetaTestimonio
      srcImg="test.jpg"
      nombre="Luis"
      testimonio="Gran revista"
    />
  );

  const imagen = screen.getByRole("img");

  expect(imagen).toBeInTheDocument();
  expect(imagen).toHaveAttribute("src", "test.jpg");
});
