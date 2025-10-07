import { createGlobalStyle } from "styled-components";
import BarlowBold from "../fonts/Barlow-bold.ttf";
import PlayfairDisplay from "../fonts/Playfair-display-Regular.ttf";

export const GlobalStyles = createGlobalStyle`

    @font-face {
        font-family: 'BarlowBold';
        src: url(${BarlowBold}) format('truetype');
        font-weight: bold;
        font-style: normal;
    }

    @font-face {
        font-family: 'PlayfairDisplay';
        src: url(${PlayfairDisplay}) format('truetype');
        font-weight: normal;
        font-style: normal;
    }

    * {
        box-sizing: border-box;
    }

    body {
        font-family: 'PlayfairDisplay', serif;
    }

    h1, h2, h3, h4, h5, h6 {
        font-family: 'BarlowBold', sans-serif;
    }

`;

