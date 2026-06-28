import { useMemo, useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import { Star } from "lucide-react";
import { Search } from "../../components/Search";
import { Avatar } from "../../components/ui/Avatar";
import { Card } from "../../components/ui/Card";
import { Table } from "../../components/ui/Table";
import {
  FeedbackMessage,
  HomeContainer,
  RepositoriesHeader,
  StatItem,
  StatsGrid,
  UserBio,
  UserCardContent,
  UserEmail,
  UserInfo,
} from "./styles";

const languageColors = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  Go: "#00ADD8",
  Ruby: "#701516",
  PHP: "#4F5D95",
};

function formatUpdatedAt(date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function Home() {
  const [user, setUser] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sortOrder, setSortOrder] = useState("desc");

  const sortedRepositories = useMemo(() => {
    return [...repositories].sort((firstRepository, secondRepository) => {
      const orderDirection = sortOrder === "desc" ? -1 : 1;

      return (
        (firstRepository.stargazers_count -
          secondRepository.stargazers_count) *
        orderDirection
      );
    });
  }, [repositories, sortOrder]);

  async function handleSearchUser(username) {
    try {
      setIsLoading(true);
      setErrorMessage("");
      setUser(null);
      setRepositories([]);

      const [userResponse, repositoriesResponse] = await Promise.all([
        axios.get(`https://api.github.com/users/${username}`),
        axios.get(`https://api.github.com/users/${username}/repos`, {
          params: {
            per_page: 100,
            type: "owner",
          },
        }),
      ]);

      setUser(userResponse.data);
      setRepositories(repositoriesResponse.data);
    } catch {
      setUser(null);
      setRepositories([]);
      setErrorMessage("Não encontramos nenhum usuário com esse nome.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <HomeContainer>
      <Search
        isLoading={isLoading}
        onSearch={handleSearchUser}
        onSortOrderChange={setSortOrder}
        sortOrder={sortOrder}
      />

      {isLoading && (
        <Card>
          <FeedbackMessage>Buscando detalhes do usuário...</FeedbackMessage>
        </Card>
      )}

      {errorMessage && (
        <Card>
          <FeedbackMessage>{errorMessage}</FeedbackMessage>
        </Card>
      )}

      {!isLoading && !errorMessage && !user && (
        <Card>
          <FeedbackMessage>
            Busque um usuário do GitHub para ver avatar, seguidores, seguidos,
            e-mail, bio e repositórios.
          </FeedbackMessage>
        </Card>
      )}

      {!isLoading && user && (
        <Card>
          <UserCardContent>
            <Avatar src={user.avatar_url} alt={user.name || user.login} />

            <UserInfo>
              <strong>{user.name || user.login}</strong>
              <a href={user.html_url} target="_blank" rel="noopener noreferrer">
                @{user.login}
              </a>

              <UserBio>{user.bio || "Este usuário não possui bio."}</UserBio>
              <UserEmail>
                E-mail: {user.email || "Não informado publicamente"}
              </UserEmail>

              <StatsGrid>
                <StatItem>
                  <span>Seguidores</span>
                  <strong>{user.followers}</strong>
                </StatItem>

                <StatItem>
                  <span>Seguidos</span>
                  <strong>{user.following}</strong>
                </StatItem>
              </StatsGrid>
            </UserInfo>
          </UserCardContent>
        </Card>
      )}

      {!isLoading && user && (
        <Card>
          <RepositoriesHeader>
            <h2>Repositórios</h2>
            <span>
              {sortOrder === "desc"
                ? "Mais estrelas primeiro"
                : "Menos estrelas primeiro"}
            </span>
          </RepositoriesHeader>

          {sortedRepositories.length > 0 ? (
            <Table>
              {sortedRepositories.map((repository) => (
                <Table.Row key={repository.id}>
                  <Table.Main>
                    <Table.TitleGroup>
                      <Table.Title
                        as={Link}
                        to={`/repositories/${repository.full_name}`}
                      >
                        {repository.name}
                      </Table.Title>

                      <Table.Badge>
                        {repository.private ? "Private" : "Public"}
                      </Table.Badge>
                    </Table.TitleGroup>

                    {repository.description && (
                      <Table.Description>
                        {repository.description}
                      </Table.Description>
                    )}

                    <Table.Meta>
                      {repository.language && (
                        <Table.Language
                          $color={languageColors[repository.language]}
                        >
                          {repository.language}
                        </Table.Language>
                      )}

                      <span>
                        Atualizado em {formatUpdatedAt(repository.updated_at)}
                      </span>
                    </Table.Meta>
                  </Table.Main>

                  <Table.Actions>
                    <Table.ActionButton type="button">
                      <Star size={16} />
                      {repository.stargazers_count}
                    </Table.ActionButton>
                  </Table.Actions>
                </Table.Row>
              ))}
            </Table>
          ) : (
            <FeedbackMessage>
              Esse usuário não possui repositórios públicos.
            </FeedbackMessage>
          )}
        </Card>
      )}
    </HomeContainer>
  );
}
