import { defineHandler } from "../../factory.ts";
import { ColorsPage } from "../../views/pages/colors.tsx";

export const colorsHandler = defineHandler(() => <ColorsPage />);
