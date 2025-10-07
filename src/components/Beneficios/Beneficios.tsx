import styled from "styled-components"
import TarjetaBeneficios from "./TarjetaBeneficios/TarjetaBeneficios";

const ContainerGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    padding: 10px 20px;
    width: 100%;
`;

const Titulo = styled.h2`
    text-align: center;
    margin: 20px 0;
    font-size: clamp(1.5rem, 3vw, 2rem);
    color: ${({ theme }) => theme.colors.primary};
`;

const Beneficios = () => {

     return (
        <>
            <Titulo>Beneficios de ser suscriptor</Titulo>
            <ContainerGrid>
                <TarjetaBeneficios 
                    nameTitulo="Contenido Exclusivo"
                    infoDescripcion="Accede a artículos, entrevistas y reportajes que no encontrarás en ningún otro lugar."
                    icon="bi bi-star-fill"
                />
                <TarjetaBeneficios 
                    nameTitulo="Actualizaciones Diarias"
                    infoDescripcion="Mantente informado con las últimas noticias y tendencias del mundo del espectáculo y la moda."
                    icon="bi bi-clock-fill"
                />
                <TarjetaBeneficios 
                    nameTitulo="Comunidad VIP"
                    infoDescripcion="Únete a una comunidad de lectores apasionados y participa en eventos exclusivos."
                    icon="bi bi-people-fill"
                />
                <TarjetaBeneficios 
                    nameTitulo="Descuentos y Ofertas"
                    infoDescripcion="Disfruta de descuentos especiales en productos y servicios seleccionados solo para suscriptores."
                    icon="bi bi-gift-fill"
                />
            </ContainerGrid>
        </>
        
     )
}

export default Beneficios;