import styled from "styled-components";

export const HomeContainer = styled.main`
  width: 100%;
  max-width: 1120px;
  margin: 4rem auto 0;
  padding: 0 1.5rem;

  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const UserCardContent = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

export const UserInfo = styled.div`
  flex: 1;

  strong {
    display: block;
    color: ${(props) => props.theme["gray-100"]};
    font-size: 1.5rem;
    line-height: 1.3;
  }

  a {
    display: inline-block;
    margin-top: 0.25rem;
    color: ${(props) => props.theme["green-300"]};
    text-decoration: none;

    &:hover {
      color: ${(props) => props.theme["green-500"]};
    }
  }
`;

export const UserBio = styled.p`
  margin-top: 1rem;
  color: ${(props) => props.theme["gray-300"]};
  line-height: 1.6;
`;

export const UserEmail = styled.p`
  margin-top: 0.75rem;
  color: ${(props) => props.theme["gray-400"]};
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const StatItem = styled.div`
  border-radius: 6px;
  background: ${(props) => props.theme["gray-900"]};
  padding: 1rem;

  span {
    display: block;
    color: ${(props) => props.theme["gray-400"]};
    font-size: 0.875rem;
  }

  strong {
    display: block;
    margin-top: 0.25rem;
    color: ${(props) => props.theme["gray-100"]};
    font-size: 1.5rem;
  }
`;

export const FeedbackMessage = styled.p`
  color: ${(props) => props.theme["gray-300"]};
  line-height: 1.6;
`;

export const RepositoriesHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.5rem;

  h2 {
    color: ${(props) => props.theme["gray-100"]};
    font-size: 1.25rem;
    line-height: 1.3;
  }

  span {
    color: ${(props) => props.theme["gray-400"]};
    font-size: 0.875rem;
  }
`;
