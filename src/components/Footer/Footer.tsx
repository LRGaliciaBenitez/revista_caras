import styled from "styled-components";
import logo from "../../assets/Logo 2.png";


const DivFooter = styled.footer`
    background-color: ${({theme}) => theme.colors.primary};
    color: ${({theme}) => theme.colors.secondary};
    text-align: center;
    padding: 20px 0;
    margin-top: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
`;

const IMG = styled.img`
    width: 120px;
    height: auto;

    @media (min-width: 768px) {
        width: 150px;
    }
`;

const ContainerIcons = styled.div`
    display: flex;
    gap: 15px;
`;

const Icon = styled.i`
    font-size: clamp(20px, 2vw, 24px);
    color: ${({theme}) => theme.colors.secondary};
    transition: color 0.3s;

    &:hover {
        color: #000;
    }
`;

const Anchor = styled.a`
    text-decoration: none;
    color: inherit;
`;

const Text = styled.p`
    font-size: clamp(14px, 1.5vw, 16px);
    text-align: center;
    margin: 0;
`;

const Footer = () => {
  return (
    <DivFooter>
        <IMG src={logo} alt="Logo Caras" />
        <ContainerIcons>
            <Anchor href="https://www.facebook.com/revistacaras" target="_blank" rel="noopener noreferrer">
                <Icon aria-label="Facebook" className="bi bi-facebook"></Icon>
            </Anchor>
            <Anchor href="https://www.instagram.com/revistacaras/" target="_blank" rel="noopener noreferrer">
                <Icon aria-label="Instagram" className="bi bi-instagram"></Icon>
            </Anchor>
            <Anchor href="https://twitter.com/revistacaras" target="_blank" rel="noopener noreferrer">
                <Icon aria-label="Twitter" className="bi bi-twitter"></Icon>
            </Anchor>
        </ContainerIcons>
        <Text>© 2024 Revista Caras. Todos los derechos reservados.</Text>
    </DivFooter>
  );
}

export default Footer;