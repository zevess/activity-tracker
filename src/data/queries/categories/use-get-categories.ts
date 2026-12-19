import { categoryService } from "@/data/service/category-service";
import { useQuery } from "@tanstack/react-query";

export function useGetCategories() {
  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isSuccess: isCategoriesLoaded,
    isError: isCategoriesError,
  } = useQuery({
    queryKey: ["get all categories"],
    queryFn: () => categoryService.getCategories(),
  });
  return {
    categories,
    isCategoriesLoading,
    isCategoriesLoaded,
    isCategoriesError,
  };
}
