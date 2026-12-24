import { defineHandler } from "../../factory.ts";
import { TextareaPage } from "../../views/pages/textarea.tsx";

export const textareaHandler = defineHandler(() => <TextareaPage />);
