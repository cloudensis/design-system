import { defineHandler } from "../../factory.ts";
import { CloudensisPage } from "../../views/pages/cloudensis.tsx";

export const cloudensisHandler = defineHandler(() => <CloudensisPage />);
