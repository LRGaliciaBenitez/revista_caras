import { renderHook, act } from "@testing-library/react";
import useSuscripcionForm from "../hooks/useSuscripcionForm";

test("actualiza los valores del formulario", () => {
  const { result } = renderHook(() => useSuscripcionForm());

  act(() => {
    result.current.handleChange({
      target: { name: "nombre", value: "Luis" }
    } as React.ChangeEvent<HTMLInputElement>);
  });

  expect(result.current.formData.nombre).toBe("Luis");
});

test("envía el formulario con datos válidos", () => {
  const { result } = renderHook(() => useSuscripcionForm());

  act(() => {
    result.current.handleChange({
      target: { name: "nombre", value: "Luis" }
    } as any);

    result.current.handleChange({
      target: { name: "email", value: "luis@test.com" }
    } as any);
  });

  act(() => {
    result.current.handleSubmit({
      preventDefault: jest.fn()
    } as any);
  });

  expect(result.current.enviado).toBe(true);
});

test("no envía si los campos están vacíos", () => {
  const { result } = renderHook(() => useSuscripcionForm());

  const alertMock = jest.spyOn(window, "alert").mockImplementation(() => {});

  act(() => {
    result.current.handleSubmit({
      preventDefault: jest.fn()
    } as any);
  });

  expect(alertMock).toHaveBeenCalledWith(
    "Por favor, completa todos los campos."
  );
  expect(result.current.enviado).toBe(false);
});


test("no envía si el email es inválido", () => {
  const { result } = renderHook(() => useSuscripcionForm());

  const alertMock = jest.spyOn(window, "alert").mockImplementation(() => {});

  act(() => {
    result.current.handleChange({
      target: { name: "nombre", value: "Luis" }
    } as any);

    result.current.handleChange({
      target: { name: "email", value: "correo-invalido" }
    } as any);
  });

  act(() => {
    result.current.handleSubmit({
      preventDefault: jest.fn()
    } as any);
  });

  expect(alertMock).toHaveBeenCalledWith(
    "Por favor, ingresa un email válido."
  );
  expect(result.current.enviado).toBe(false);
});

