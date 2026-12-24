import { defineHandler } from "../../factory.ts";
import { SelectPage } from "../../views/pages/select.tsx";

export const selectHandler = defineHandler(() => <SelectPage />);
