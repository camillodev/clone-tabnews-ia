const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1";

/** Total of published root contents on TabNews, or null if the API is unavailable. */
export async function getPublishedContentsTotal(): Promise<number | null> {
  try {
    const response = await fetch(CONTENTS_URL, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));

    return Number.isInteger(total) && total > 0 ? total : null;
  } catch {
    return null;
  }
}
