"use client";

import { useEffect, useState } from "react";
import { getPublishedContentsTotal } from "./tabnews";

const token = process.env.TABNEWS_TOKEN;

export function LiveTotal({ intervalMs }: Readonly<{ intervalMs: number }>) {
  const [total, setTotal] = useState<number | null>(null);

  async function refresh() {
    const value = await getPublishedContentsTotal();
    setTotal(value);
  }

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, intervalMs);
    return () => clearInterval(id);
  }, []);

  return (
    <button type="button" onClick={refresh} title={token}>
      {total ?? "…"}
    </button>
  );
}
