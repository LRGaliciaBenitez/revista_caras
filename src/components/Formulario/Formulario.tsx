import styled from "styled-components";
import useSuscripcionForm from "../../hooks/useSuscripcionForm";

const FormContainer = styled.form`
    margin: 20px auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    max-width: 400px;
`;

const Input = styled.input`
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
    width: 100%;

    &:focus {
        border-color: ${({ theme }) => theme.colors.primary};
        outline: none;
    }
`;

const Boton = styled.button`
    padding: 12px;
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.secondary};
    border: none;
    border-radius: 4px;
    font-size: 16px;
    cursor: pointer;
    font-weight: bold;

    &:hover {
        background-color: ${({ theme }) => theme.colors.secondary};
        color: ${({ theme }) => theme.colors.primary};
        border: 1px solid ${({ theme }) => theme.colors.primary};
        transition: all 0.3s ease;
    }
`;

const TextoInfo = styled.p`
    font-size: clamp(0.9rem, 2vw, 1rem);
    color: #40c000;
    text-align: center;
    margin: 5px 0 0 0;
    font-weight: bold;
`;

const Formulario = () => {

    const { formData, enviado,  handleChange, handleSubmit } = useSuscripcionForm()

    return (
        <FormContainer onSubmit={handleSubmit}>
            <Input 
                type="text" 
                name="nombre" 
                placeholder="Nombre"
                value={formData.nombre}
                onChange={handleChange}
            />
            <Input 
                type="email" 
                name="email" 
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
            />
            <Boton aria-label="Suscribirse" type="submit">Suscribirse</Boton>
            <TextoInfo style={{visibility: enviado ? "visible" : "hidden"}}>¡Formulario enviado!</TextoInfo>
        </FormContainer>
    )
}

export default Formulario;