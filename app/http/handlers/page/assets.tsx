import { defineHandler } from "../../factory.ts";
import { AssetsPage } from "../../views/pages/assets.tsx";

export const assetsHandler = defineHandler(() => <AssetsPage />);
