import React from 'react';
import styled from 'styled-components';
import logo from '../../assets/Logo 2.png';

const HeaderContainer = styled.header`
    width: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.secondary};

    @media (min-width: 768px) {
        flex-direction: row;
        justify-content: space-between;
    }
`;

const Logo = styled.img`
    width: 200px;
    height: auto;
    margin-bottom: 20px;

    @media (min-width: 768px) {
        width: 250px;   
        margin-bottom: 0;
    }
`;

const ContainerInfo = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    width: 80%;

    @media (min-width: 768px) {
        width: 60%;
    }
`;

const Titulo = styled.h1`
    font-size: clamp(1.5rem, 2.5vw, 2rem);
    margin: 0 0 10px 0;
`;

const Texto = styled.p`
    font-size: clamp(1rem, 2vw, 1.25rem);
    margin: 0 0 10px 0;

    @media (min-width: 768px) {
        width: 80%;
    }
`;

const Header = () => {

    return (
        <HeaderContainer>
            <Logo src={logo} alt="Revista Caras Logo" />
            <ContainerInfo>
                <Titulo>Vive el glamour, la moda y el estilo</Titulo>
                <Texto>
                    Suscríbete al newletter de Caras y accede al mundo de las celebridades, tendencias y lujo en cada edición.
                </Texto>
            </ContainerInfo>
        </HeaderContainer>
    )
}

export default Header;