interface CategoryPillProps {
  name: string;
}

export default function CategoryPill({ name }: CategoryPillProps) {
  return (
    <button className="px-6 py-3 bg-white rounded-full text-gray-900 font-medium hover:bg-gray-50 transition-colors shadow-sm hover:shadow-md whitespace-nowrap">
      {name}
    </button>
  );
}
