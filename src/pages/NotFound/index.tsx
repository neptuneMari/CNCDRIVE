import { Link } from "react-router";

import { PageMeta } from "../../components/shared/PageMeta";
import { Button } from "../../components/ui/Button";
import { Container } from "../../components/ui/Container";
import { Wrapper } from "./styles";

export const NotFound = () => (
    <Container>
        <PageMeta title="Página não encontrada" description="O endereço acessado não existe na CNCDRIVE." />
        <Wrapper>
            <strong>404</strong>
            <h1>Página não encontrada</h1>
            <p>O endereço pode ter mudado ou o produto não está mais disponível.</p>
            <div>
                <Button as={Link} to="/">
                    Voltar ao início
                </Button>
                <Button as={Link} to="/produtos" $variant="outline">
                    Ver produtos
                </Button>
            </div>
        </Wrapper>
    </Container>
);
