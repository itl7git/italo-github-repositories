import styled from "styled-components";

export const CardContainer = styled.section`
  background: ${(props) => props.theme["gray-700"]};
  border: 1px solid ${(props) => props.theme["gray-600"]};
  border-radius: 8px;
  padding: 1.5rem;
`;
