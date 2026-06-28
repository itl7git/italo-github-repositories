import styled from "styled-components";

export const SearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const SearchForm = styled.form`
  display: flex;
  gap: 1rem;

  input {
    flex: 1;
    border-radius: 6px;
    border: 0;
    background: ${(props) => props.theme["gray-900"]};
    color: ${(props) => props.theme["gray-300"]};
    padding: 1rem;

    &::placeholder {
      color: ${(props) => props.theme["gray-500"]};
    }

    &[aria-invalid="true"] {
      box-shadow: 0 0 0 2px ${(props) => props.theme["red-500"]};
    }
  }

  button {
    display: flex;
    align-items: center;
    gap: 0.75rem;

    border: 0;
    padding: 1rem;
    background: transparent;
    border: 1px solid ${(props) => props.theme["green-300"]};
    color: ${(props) => props.theme["green-300"]};
    font-weight: bold;
    border-radius: 6px;
    cursor: pointer;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &:not(:disabled):hover {
      background: ${(props) => props.theme["green-500"]};
      border-color: ${(props) => props.theme["green-500"]};
      color: ${(props) => props.theme.white};
      transition:
        background-color 0.2s,
        color 0.2s,
      border-color 0.2s;
    }
  }

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

export const SearchError = styled.span`
  color: ${(props) => props.theme["red-300"]};
  font-size: 0.875rem;
`;

export const OrderActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

export const FilterLabel = styled.p`
  color: ${(props) => props.theme["gray-300"]};
  font-size: 0.875rem;
  font-weight: bold;
`;

export const OrderButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  border: 0;
  border-radius: 6px;
  background: ${(props) => props.theme["gray-700"]};
  color: ${(props) => props.theme["gray-100"]};
  padding: 0.75rem 1rem;
  font-weight: bold;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;

  &:hover {
    background: ${(props) => props.theme["green-700"]};
    color: ${(props) => props.theme.white};
  }
`;
