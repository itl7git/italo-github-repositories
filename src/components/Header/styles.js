import styled from "styled-components"

export const HeaderContainer = styled.header`
  background-color: ${(props) => props.theme['gray-900']};
  padding: 2.5rem 0 2.5rem;
`

export const HeaderContent = styled.div`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 1.5rem;

  display: flex;
  align-items: center;
`

export const RepositoryLink = styled.a`
  color: ${(props) => props.theme["gray-100"]};
  text-decoration: none;
  transition: color 0.2s;

  h2 {
    font-size: 1.5rem;
    line-height: 1.3;
  }

  &:hover {
    color: ${(props) => props.theme["green-300"]};
  }
`
