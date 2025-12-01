import { categoryGroups } from "@/app/data/categories";
import CategoryPill from "./CategoryPill";

export default function CategoriesSection() {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className=" space-y-6">
          {categoryGroups.map((group, index) => (
            <div key={index} className="flex  justify-center flex-wrap gap-3">
              <CategoryPill name={group.mainCategory} />
              {group.subCategories.map((subCat, subIndex) => (
                <CategoryPill key={subIndex} name={subCat} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
