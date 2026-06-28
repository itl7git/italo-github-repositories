import styled from "styled-components";

export const TableContainer = styled.div`
  width: 100%;
  border-top: 1px solid ${(props) => props.theme["gray-600"]};
`;

export const TableRow = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 1.5rem;
  padding: 1.75rem 0;
  border-bottom: 1px solid ${(props) => props.theme["gray-600"]};

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const TableMain = styled.div`
  min-width: 0;
`;

export const TableTitleGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
`;

export const TableTitle = styled.a`
  color: #2f81f7;
  font-size: 1.25rem;
  font-weight: bold;
  line-height: 1.3;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const TableBadge = styled.span`
  border: 1px solid ${(props) => props.theme["gray-500"]};
  border-radius: 999px;
  color: ${(props) => props.theme["gray-300"]};
  font-size: 0.75rem;
  line-height: 1;
  padding: 0.25rem 0.5rem;
`;

export const TableDescription = styled.p`
  margin-top: 0.75rem;
  color: ${(props) => props.theme["gray-300"]};
  line-height: 1.5;
`;

export const TableMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
  color: ${(props) => props.theme["gray-400"]};
  font-size: 0.875rem;
`;

export const TableLanguage = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;

  &::before {
    content: "";
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 50%;
    background: ${(props) => props.$color || "#2f81f7"};
  }
`;

export const TableActions = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;

  @media (max-width: 640px) {
    justify-content: flex-start;
  }
`;

export const TableActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 6.75rem;
  border: 1px solid ${(props) => props.theme["gray-500"]};
  border-radius: 6px;
  background: ${(props) => props.theme["gray-700"]};
  color: ${(props) => props.theme["gray-100"]};
  padding: 0.5rem 0.75rem;
  font-weight: bold;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background-color 0.2s;

  &:hover {
    background: ${(props) => props.theme["gray-600"]};
    border-color: ${(props) => props.theme["gray-400"]};
  }
`;
