import { MapPin } from "lucide-react";

import { COMPANY, MAPS_URL } from "../../../config/company";
import { Address } from "./styles";

export const BusinessAddress = () => {
    const { street, district, city, state, zipCode } = COMPANY.address;

    return (
        <Address>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin size={18} aria-hidden="true" />
                <span>
                    {street}
                    <br />
                    {district} — {city}/{state} — CEP {zipCode}
                </span>
            </a>
        </Address>
    );
};
