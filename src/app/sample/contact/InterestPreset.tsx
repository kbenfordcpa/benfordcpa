"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { consultationInterests } from "@/lib/consultation";

/*
 * The home page opener sends ?interest=… here. The live ContactForm's
 * select is uncontrolled, so set its value once it is on the page.
 */
export function InterestPreset() {
  const params = useSearchParams();
  const wanted = params.get("interest");

  useEffect(() => {
    if (!wanted) return;
    const match = consultationInterests.find((i) => i === wanted);
    const select = document.getElementById("interest");
    if (match && select instanceof HTMLSelectElement) select.value = match;
  }, [wanted]);

  return null;
}
