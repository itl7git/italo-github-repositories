import { useState } from "react";
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  SearchIcon,
} from "lucide-react";
import {
  FilterLabel,
  OrderActions,
  OrderButton,
  SearchContainer,
  SearchForm,
} from "./styles";

export function Search({
  isLoading = false,
  onSearch,
  onSortOrderChange,
  sortOrder = "desc",
}) {
  const [query, setQuery] = useState("");

  const isDescending = sortOrder === "desc";

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    onSearch?.(trimmedQuery);
  }

  function handleToggleSortOrder() {
    onSortOrderChange?.(isDescending ? "asc" : "desc");
  }

  const SortIcon = isDescending ? ArrowDownWideNarrow : ArrowUpNarrowWide;
  const sortLabel = isDescending ? "Decrescente" : "Crescente";

  return (
    <SearchContainer>
      <SearchForm onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Buscar usuário do GitHub..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" disabled={isLoading || !query.trim()}>
          <SearchIcon size={20} />
          {isLoading ? "Buscando..." : "Buscar"}
        </button>
      </SearchForm>

      <OrderActions>
        <FilterLabel>Filtros</FilterLabel>

        <OrderButton
          type="button"
          onClick={handleToggleSortOrder}
          aria-label={`Ordenação ${sortLabel.toLowerCase()}`}
          title="Alternar ordenação"
        >
          <SortIcon size={18} />
          {sortLabel}
        </OrderButton>
      </OrderActions>
    </SearchContainer>
  );
}
