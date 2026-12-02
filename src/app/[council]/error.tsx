"use client";

import { useEffect } from "react";
import { ContentError } from "@/components/ContentError";
import { PageMain } from "@/components/PageMain";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageMain>
      <ContentError digest={error.digest} reset={reset} />
    </PageMain>
  );
}
