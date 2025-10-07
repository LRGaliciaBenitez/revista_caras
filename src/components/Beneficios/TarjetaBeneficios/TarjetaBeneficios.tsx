import styled from "styled-components";

const Tarjeta = styled.div`
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.secondary};
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    text-align: center;
    transition: transform 0.3s ease;

    &:hover {
        transform: translateY(-10px);
    }
`;

const Titulo = styled.h3`
    margin-bottom: 10px;
    font-size: clamp(1.2rem, 2.5vw, 1.5rem);
`;

const Descripcion = styled.p`
    font-size: clamp(1rem, 2vw, 1.2rem);
    line-height: 1.5;
    margin-bottom: 10px;
    min-height: 150px;

    @media (min-width: 768px) {
        min-height: 100px;
    }
`;

const Icono = styled.i`
    font-size: 40px;
    margin-bottom: 15px;
`;

interface props {
    nameTitulo: string;
    infoDescripcion: string;
    icon: string;
}

const TarjetaBeneficios : React.FC<props> = ( {nameTitulo, infoDescripcion, icon} ) => {

    return (
        <Tarjeta>
            <Titulo>{nameTitulo}</Titulo>
            <Descripcion>{infoDescripcion}</Descripcion>
            <Icono className={icon}></Icono>
        </Tarjeta>
    )
}

export default TarjetaBeneficios;