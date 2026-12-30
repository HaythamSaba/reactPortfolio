import { useEffect } from "react";

// This is a Vite SPA with no server-side rendering, so per-page <title> and
// meta description are set directly on mount and restored on unmount —
// otherwise they'd keep whatever the case study page last set.
export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    const previousTitle = document.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.getAttribute("content");

    document.title = title;
    if (descriptionTag && description) {
      descriptionTag.setAttribute("content", description);
    }

    return () => {
      document.title = previousTitle;
      if (descriptionTag && previousDescription != null) {
        descriptionTag.setAttribute("content", previousDescription);
      }
    };
  }, [title, description]);
}
