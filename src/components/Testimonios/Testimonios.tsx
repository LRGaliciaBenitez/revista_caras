import styled from "styled-components";
import Imagen1 from "../../assets/ImagenesUsuarios/close-up-smiley-man-taking-selfie.jpg";
import Imagen2 from "../../assets/ImagenesUsuarios/medium-shot-smiley-man-with-backpack.jpg";
import Imagen3 from "../../assets/ImagenesUsuarios/outdoor-shot-young-caucasian-man-with-beard-relaxing-open-air-surrounded-by-beautiful-mountain-setting-rainforest.jpg";
import Imagen4 from "../../assets/ImagenesUsuarios/portrait-smiling-blonde-woman.jpg";
import Imagen5 from "../../assets/ImagenesUsuarios/portrait-young-woman-taking-selfies-while-standing-outdoors-street.jpg";
import Imagen6 from "../../assets/ImagenesUsuarios/young-woman-posing-outdoor-field.jpg";
import TarjetaTestimonio from "./TarjetaTesminio/TarjetaTestimonio";


const ContainerTestimonios = styled.section`
    padding: 40px 20px;
    display: flex;
    gap: 20px;
    width: 100%;
    max-width: 700px;
    margin: 20px auto;
    overflow-x: auto;
`;

const Titulo = styled.h2`
    color: ${({theme}) => theme.colors.primary};
    text-align: center;
    font-size: clamp(1.5rem, 4vw, 2rem);
    margin-bottom: 20px;
`;

const Testimonios = () => {
  
    return (
        <>
            <Titulo>Lo que dicen nuestros lectores</Titulo>
            <ContainerTestimonios>
                <TarjetaTestimonio 
                    srcImg={Imagen1} 
                    nombre="Luis Garcia"
                    testimonio="Excelente revista, siempre con contenido actualizado y relevante. Me encanta la variedad de temas que abordan."
                />
                <TarjetaTestimonio     
                    srcImg={Imagen2} 
                    nombre="Ana Martinez"
                    testimonio="La calidad de las fotos y los artículos es impresionante. Es mi revista favorita para estar al día con las tendencias."
                />
                <TarjetaTestimonio 
                    srcImg={Imagen3}
                    nombre="Carlos Lopez"
                    testimonio="Me gusta mucho la sección de entrevistas, siempre son muy inspiradoras. Además, el diseño de la revista es muy atractivo."
                />
                <TarjetaTestimonio 
                    srcImg={Imagen4}
                    nombre="Sofia Rodriguez"
                    testimonio="La revista tiene un enfoque muy fresco y moderno. Me encanta cómo combinan moda, cultura y estilo de vida en cada edición."
                />
                <TarjetaTestimonio 
                    srcImg={Imagen5}
                    nombre="Maria Gonzalez"
                    testimonio="Siempre espero con ansias la próxima edición. La revista es una fuente constante de inspiración y creatividad."
                />
                <TarjetaTestimonio 
                    srcImg={Imagen6}
                    nombre="Javier Hernandez"
                    testimonio="La revista es muy completa, cubre una amplia gama de temas que me interesan. Además, la calidad del contenido es excepcional."
                />
            </ContainerTestimonios>
        </>
    )
}

export default Testimonios;