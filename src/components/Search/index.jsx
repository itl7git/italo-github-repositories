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
  SearchError,
  SearchForm,
} from "./styles";

export function Search({
  isLoading = false,
  errorMessage,
  isSubmitDisabled = false,
  onSubmit,
  onSortOrderChange,
  registerUsername,
  sortOrder = "desc",
}) {
  const isDescending = sortOrder === "desc";

  function handleToggleSortOrder() {
    onSortOrderChange?.(isDescending ? "asc" : "desc");
  }

  const SortIcon = isDescending ? ArrowDownWideNarrow : ArrowUpNarrowWide;
  const sortLabel = isDescending ? "Decrescente" : "Crescente";

  return (
    <SearchContainer>
      <SearchForm onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Buscar usuário do GitHub..."
          aria-invalid={Boolean(errorMessage)}
          {...registerUsername}
        />
        <button type="submit" disabled={isLoading || isSubmitDisabled}>
          <SearchIcon size={20} />
          {isLoading ? "Buscando..." : "Buscar"}
        </button>
      </SearchForm>

      {errorMessage && <SearchError>{errorMessage}</SearchError>}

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
