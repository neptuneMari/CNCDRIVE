import styled, { keyframes } from "styled-components";
import { theme } from "../../../styles/theme";

const fadeIn = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

const slideIn = keyframes`
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
`;

export const Overlay = styled.div`
    position: fixed;
    inset: 0;
    z-index: 200;
    background: rgb(10 12 16 / 55%);
    animation: ${fadeIn} 0.2s ease;
`;

export const Drawer = styled.aside`
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 201;
    display: flex;
    flex-direction: column;
    width: min(420px, 100%);
    background: ${theme.colors.white};
    box-shadow: -12px 0 40px rgb(0 0 0 / 15%);
    animation: ${slideIn} 0.25s ease;
`;

export const DrawerHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 20px;
    border-bottom: 1px solid ${theme.colors.border};

    h2 {
        font-size: 18px;

        span {
            color: ${theme.colors.textMuted};
            font-weight: 500;
        }
    }
`;

export const CloseButton = styled.button`
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: 0;
    border-radius: ${theme.radius.sm};
    background: transparent;

    &:hover {
        background: ${theme.colors.surface};
    }
`;

export const ItemList = styled.ul`
    flex: 1;
    overflow-y: auto;
    margin: 0;
    padding: 8px 20px;
    list-style: none;
`;

export const ItemRow = styled.li`
    display: grid;
    grid-template-columns: 72px 1fr auto;
    gap: 14px;
    padding: 16px 0;
    border-bottom: 1px solid ${theme.colors.border};
`;

export const ItemInfo = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    min-width: 0;

    a {
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;

        &:hover {
            color: ${theme.colors.primary};
        }
    }

    small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
    }

    strong {
        margin-bottom: 4px;
        font-size: 15px;
    }
`;

export const RemoveButton = styled.button`
    align-self: flex-start;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 0;
    border-radius: ${theme.radius.sm};
    background: transparent;
    color: ${theme.colors.textMuted};

    &:hover {
        background: ${theme.colors.primarySoft};
        color: ${theme.colors.primary};
    }
`;

export const DrawerFooter = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 18px 20px 22px;
    border-top: 1px solid ${theme.colors.border};
    background: ${theme.colors.surface};

    small {
        color: ${theme.colors.textMuted};
        font-size: 12px;
    }
`;

export const SubtotalRow = styled.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;

    strong {
        font-size: 22px;
    }
`;

export const EmptyState = styled.div`
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 32px;
    color: ${theme.colors.textMuted};
    text-align: center;

    svg {
        color: #c3c8cf;
    }
`;
