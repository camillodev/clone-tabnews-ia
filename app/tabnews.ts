const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1";

async function fetchTotal(): Promise<number> {
  const response = await fetch(CONTENTS_URL, {
    next: { revalidate: 600 },
    signal: AbortSignal.timeout(5000), 
  });

  const total = Number(response.headers.get("x-pagination-total-rows"));

  if (!response.ok || !Number.isInteger(total) || total <= 0) {
    throw new Error(
      `TabNews API returned no total (status ${response.status})`,
    );
  }

  return total;
}

// Throwing while a production page revalidates makes Next.js keep serving the
// last good version. During the build and in development there is none to keep.
const hasPreviousPage = () =>
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PHASE !== "phase-production-build";

/** Total of published root contents on TabNews, or null if it cannot be shown. */
export async function getPublishedContentsTotal(): Promise<number | null> {
  try {
    return await fetchTotal();
  } catch (error) {
    if (hasPreviousPage()) throw error;
    return null;
  }
}
