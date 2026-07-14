import styled from "styled-components"

const Tarjeta = styled.article`
    min-width: 300px;
    max-width: 300px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    border-radius: 8px;
    padding: 20px;
`;

const Container = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
`;

const Imagen = styled.img`
    width: 50px;
    height: 50px;
    border-radius: 50%;
    object-fit: cover;
`;

const Tiyulo = styled.h3`
    font-size: clamp(1.2rem, 2.5vw, 1.5rem);
    margin: 0;
`;

const Texto = styled.p`
    font-size: clamp(1rem, 2vw, 1.2rem);
    color: #555;
    line-height: 1.4;
    margin: 0;
    text-align: justify;
`;

interface props {
    srcImg: string;
    nombre: string;
    testimonio: string;
}

const TarjetaTestimonio: React.FC<props> = ( {srcImg, nombre, testimonio} ) => {

  return (
    <Tarjeta>
        <Container>
            <Imagen 
                src={srcImg} 
                alt={nombre}
            />
            <Tiyulo>{nombre}</Tiyulo>
        </Container>
        <Texto>{testimonio}</Texto>
    </Tarjeta>
  )
}

export default TarjetaTestimonio;