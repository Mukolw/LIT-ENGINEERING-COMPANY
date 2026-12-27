import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

//export default defineConfig({ plugins: [react()] });
export default defineConfig({
	plugins: [react()],
	base: "https://github.com/Mukolw/LIT-ENGINEERING-COMPANY.git", // Make sure to include the slashes and your repo name
});
