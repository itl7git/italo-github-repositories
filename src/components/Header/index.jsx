import { HeaderContainer, HeaderContent, RepositoryLink } from "./styles";

export function Header() {
  return (
    <HeaderContainer>
      <HeaderContent>
        <RepositoryLink
          href="https://github.com/itl7git/italo-github-repositories.git"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>Italo Github Repositories</h2>
        </RepositoryLink>
      </HeaderContent>
    </HeaderContainer>
  );
}
