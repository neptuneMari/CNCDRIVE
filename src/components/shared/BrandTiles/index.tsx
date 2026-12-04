import { Link } from "react-router";

import { getBrandUrl, mainBrands } from "../../../data/manufacturers";
import { Grid, Tile } from "./styles";

// Grade de marcas clicáveis: atalho direto para o catálogo filtrado.
export const BrandTiles = () => (
    <Grid>
        {mainBrands.map(({ name, logo }) => (
            <li key={name}>
                <Tile as={Link} to={getBrandUrl(name)}>
                    <img src={logo} alt="" data-brand={name} loading="lazy" />
                    <span>{name}</span>
                </Tile>
            </li>
        ))}
    </Grid>
);
