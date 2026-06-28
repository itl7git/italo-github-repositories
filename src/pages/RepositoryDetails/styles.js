import styled from "styled-components";

export const RepositoryDetailsContainer = styled.main`
  width: 100%;
  max-width: 1120px;
  margin: 4rem auto 0;
  padding: 0 1.5rem;

  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const BackLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  align-self: flex-start;
  color: ${(props) => props.theme["green-300"]};
  font-weight: bold;
  line-height: 1;
  text-decoration: none;
  transition: color 0.2s;

  svg {
    flex-shrink: 0;
  }

  &:hover {
    color: ${(props) => props.theme["green-500"]};
  }
`;

export const RepositoryHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

export const RepositoryTitle = styled.div`
  min-width: 0;

  h1 {
    color: #2f81f7;
    font-size: 2rem;
    line-height: 1.2;
    overflow-wrap: anywhere;
  }

  p {
    margin-top: 0.75rem;
    color: ${(props) => props.theme["gray-300"]};
    line-height: 1.6;
  }
`;

export const GithubLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 6px;
  background: ${(props) => props.theme["green-500"]};
  color: ${(props) => props.theme.white};
  padding: 0.875rem 1rem;
  font-weight: bold;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.2s;

  &:hover {
    background: ${(props) => props.theme["green-700"]};
  }
`;

export const RepositoryStats = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const RepositoryStat = styled.div`
  border-radius: 6px;
  background: ${(props) => props.theme["gray-900"]};
  padding: 1rem;

  span {
    display: block;
    color: ${(props) => props.theme["gray-400"]};
    font-size: 0.875rem;
  }

  strong {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.25rem;
    color: ${(props) => props.theme["gray-100"]};
    font-size: 1.5rem;
  }
`;

export const LanguageValue = styled.strong`
  &::before {
    content: "";
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 50%;
    background: ${(props) => props.$color || "#2f81f7"};
  }
`;

export const FeedbackMessage = styled.p`
  color: ${(props) => props.theme["gray-300"]};
  line-height: 1.6;
`;
