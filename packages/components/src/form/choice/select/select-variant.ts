"use client";

import { createContext, useContext } from "react";

type SelectVariant = "default" | "pill";

const SelectVariantContext = createContext<SelectVariant>("default");

function useSelectVariant() {
  return useContext(SelectVariantContext);
}

export { type SelectVariant, SelectVariantContext, useSelectVariant };
