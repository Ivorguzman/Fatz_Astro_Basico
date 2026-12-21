// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
// con estas configuraciones se puede evitar que los estilos se inyecten en el HTML y se mantengan en archivos CSS separados . Los creadores de Astro recomiendan usar esta opción para mejorar el rendimiento y la mantenibilidad del código, especialmente en proyectos grandes o complejos.
export default defineConfig({
	build: {
		inlineStylesheets: "never",
	},
});
