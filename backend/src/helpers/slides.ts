
import pool from "../config/db";
export async function getPresentationContentById(id: string): Promise<string | null> {
  try {
    // ✅ Requête SQL pour récupérer la présentation par son codeformation
    const result = await pool.query(
      'SELECT contenu FROM presentation WHERE id_presentation = $1 LIMIT 1',
      [id]
    );

    if (result.rows.length === 0) {
      return null; // Aucun enregistrement trouvé
    }

    // ✅ Retourne le contenu de la présentation
    return result.rows[0].contenu as string;
  } catch (error) {
    console.error('Erreur lors de la récupération de la présentation :', error);
    return null;
  }
}
export function extractSlideTitles(jsonData: any): string[] {
  const titles: string[] = [];

  if (jsonData.slides && Array.isArray(jsonData.slides)) {
    jsonData.slides.forEach((slide: any) => {
      if (slide.elements && Array.isArray(slide.elements)) {
        slide.elements.forEach((element: any) => {
          // ✅ Critère pour identifier un titre :
          // - name contient "Title" OU
          // - taille de police > 20px (dans le style)
          if (element.type === "text" && element.content) {
            const isTitle =
              (element.name && element.name.toLowerCase().includes("title")) ||
              /font-size:\s*(\d+(\.\d+)?)px/.test(element.content) &&
              parseFloat(element.content.match(/font-size:\s*(\d+(\.\d+)?)px/)?.[1] || "0") > 20;

            if (isTitle) {
              // Nettoyer le HTML pour garder uniquement le texte
              const cleanText = element.content
                .replace(/<[^>]+>/g, "") // Supprime les balises HTML
                .replace(/&nbsp;/g, " ") // Remplace les espaces insécables
                .trim();

              if (cleanText) {
                titles.push(cleanText);
              }
            }
          }
        });
      }
    });
  }

  return titles;
}


export function extractTextBySlide(jsonData: any): { slideIndex: number; texts: string[] }[] {
  const slidesText: { slideIndex: number; texts: string[] }[] = [];

  if (jsonData.slides && Array.isArray(jsonData.slides)) {
    jsonData.slides.forEach((slide: any, index: number) => {
      const slideTexts: string[] = [];

      if (slide.elements && Array.isArray(slide.elements)) {
        slide.elements.forEach((element: any) => {
          if (element.type === "text" && element.content) {
            // Nettoyer le HTML et décoder les entités
            const cleanText = element.content
              .replace(/<[^>]+>/g, "") // Supprime les balises HTML
              .replace(/&nbsp;/g, " ") // Remplace les espaces insécables
              .trim();

            if (cleanText) {
              slideTexts.push(cleanText);
            }
          }
        });
      }

      // Ajouter la slide avec ses textes si elle contient du contenu
      if (slideTexts.length > 0) {
        slidesText.push({ slideIndex: index + 1, texts: slideTexts });
      }
    });
  }

  return slidesText;
}