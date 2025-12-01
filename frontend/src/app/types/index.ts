export interface StyleCategory {
  name: string;
}

export interface IndustryCategory {
  mainCategory: string;
}

export interface MegaMenuProps {
  type: "style" | "industry";
  isOpen: boolean;
}

export interface CategoryGroup {
  mainCategory: string;
  subCategories: string[];
}
