"use client";

import "@/styles/global.scss";
import { ContentError } from "@/components/ContentError";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="govuk-template">
      <body className="govuk-template__body">
        <main className="govuk-main-wrapper govuk-width-container" id="main">
          <ContentError digest={error.digest} reset={reset} />
        </main>
      </body>
    </html>
  );
}
