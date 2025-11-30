import { useNavigate } from "react-router-dom";

export function useGlobalSearch() {
  const navigate = useNavigate();

  const handleSearchRedirect = (query: string) => {
    if (query.trim()) {
      navigate(`/?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return { handleSearchRedirect };
}
