// Caminho público de um arquivo em /public respeitando a base do site (GitHub Pages).
export const urlMidia = (caminho) => `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}/${caminho}`
