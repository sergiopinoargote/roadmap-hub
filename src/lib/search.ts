type Searchable = { title: string; description: string; category: string };

export function filterRoadmaps<T extends Searchable>(
  items: T[],
  query: string,
  category: string,
): T[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    return (
      q === '' || `${item.title} ${item.description}`.toLowerCase().includes(q)
    );
  });
}
