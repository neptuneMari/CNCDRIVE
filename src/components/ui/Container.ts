import styled from "styled-components";
import { theme } from "../../styles/theme";

// Centraliza o conteúdo e limita a largura máxima em todas as páginas.
export const Container = styled.div`
    width: min(${theme.container}, 92%);
    margin: 0 auto;
`;
