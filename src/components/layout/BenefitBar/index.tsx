import { storeBenefits } from "../../../data/content";
import { Benefit, Bar, List } from "./styles";

export const BenefitBar = () => (
    <Bar aria-label="Vantagens de comprar na CNCDRIVE">
        <List>
            {storeBenefits.map(({ icon: Icon, title, text }) => (
                <Benefit key={title}>
                    <Icon aria-hidden="true" />
                    <span>
                        <strong>{title}</strong>
                        <small>{text}</small>
                    </span>
                </Benefit>
            ))}
        </List>
    </Bar>
);
