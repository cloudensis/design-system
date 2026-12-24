import { defineHandler } from "../../factory.ts";
import { ButtonPage } from "../../views/pages/button.tsx";

export const buttonHandler = defineHandler(() => <ButtonPage />);
