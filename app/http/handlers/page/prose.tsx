import { defineHandler } from "../../factory.ts";
import { ProsePage } from "../../views/pages/prose.tsx";

export const proseHandler = defineHandler(() => <ProsePage />);
