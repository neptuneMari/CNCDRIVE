import { Link } from "react-router";
import { Barcode, Clock, CreditCard, Lock, MessageCircle } from "lucide-react";

import { COMPANY } from "../../../config/company";
import { buildWhatsAppUrl } from "../../../utils/whatsapp";
import { BusinessAddress } from "../../shared/BusinessAddress";
import { SocialLinks } from "../../shared/SocialLinks";
import { Bottom, StaffLink, Column, Columns, FooterBar, FooterBrand, InfoLine, Payments } from "./styles";

const footerLinks = {
    Loja: [
        { label: "Todos os produtos", to: "/produtos" },
        { label: "Carrinho", to: "/carrinho" },
        { label: "Garantia, trocas e envio", to: "/politicas" },
    ],
    Empresa: [
        { label: "Sobre a CNCDRIVE", to: "/sobre" },
        { label: "Serviços", to: "/servicos" },
        { label: "Contato", to: "/contato" },
    ],
};

export const Footer = () => (
    <FooterBar>
        <Columns>
            <Column>
                <FooterBrand>
                    <img src="/logo-cncdrive.webp" alt="" width={48} height={48} />
                    <span>
                        {COMPANY.name.slice(0, 3)}
                        <em>{COMPANY.name.slice(3)}</em>
                    </span>
                </FooterBrand>
                <p>
                    Peças, assistência técnica e retrofit para máquinas CNC. Atendimento multimarca em
                    bancada e in loco.
                </p>
                <SocialLinks />
            </Column>

            {Object.entries(footerLinks).map(([title, links]) => (
                <Column key={title} as="nav" aria-label={title}>
                    <h2>{title}</h2>
                    <ul>
                        {links.map(({ label, to }) => (
                            <li key={to}>
                                <Link to={to}>{label}</Link>
                            </li>
                        ))}
                    </ul>
                </Column>
            ))}

            <Column>
                <h2>Atendimento</h2>
                <InfoLine href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={18} aria-hidden="true" />
                    {COMPANY.phoneDisplay}
                </InfoLine>
                <InfoLine as="p">
                    <Clock size={18} aria-hidden="true" />
                    {COMPANY.businessHours}
                </InfoLine>
                <BusinessAddress />
            </Column>
        </Columns>

        <Payments aria-label="Formas de pagamento">
            <span>Formas de pagamento:</span>
            <span>
                <Barcode size={18} aria-hidden="true" />
                PIX com desconto
            </span>
            <span>
                <CreditCard size={18} aria-hidden="true" />
                Cartão de crédito em até 6x
            </span>
        </Payments>

        <Bottom>
            <p>
                © {new Date().getFullYear()} {(COMPANY.legalName || COMPANY.name).replace(/\.$/, "")}. Todos os direitos reservados.
                {COMPANY.cnpj && <span> CNPJ {COMPANY.cnpj}.</span>}
            </p>
            {/* Entrada discreta para quem cadastra os produtos (leva ao painel). */}
            <StaffLink to="/admin" rel="nofollow" title="Entrar como administrador">
                <Lock size={13} aria-hidden="true" />
                Administrador
            </StaffLink>
        </Bottom>
    </FooterBar>
);
