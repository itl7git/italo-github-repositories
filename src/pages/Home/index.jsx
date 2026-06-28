import { useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Search } from "../../components/Search";
import { Avatar } from "../../components/ui/Avatar";
import { Card } from "../../components/ui/Card";
import { Table } from "../../components/ui/Table";
import { useUserDetails } from "../../hooks/use-user-details";
import { useUserRepositories } from "../../hooks/use-user-repositories";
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
import { languageColors } from "../../utils/util";
import { formatUpdatedAt } from "../../utils/formatter";

const searchFormSchema = z.object({
  username: z.string().trim().min(1, "Informe um usuário do GitHub."),
});

export function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchedUsername = searchParams.get("username") ?? "";
  const sortOrder = searchParams.get("order") === "asc" ? "asc" : "desc";
  const searchFormValues = useMemo(
    () => ({
      username: searchedUsername,
    }),
    [searchedUsername],
  );

  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm({
    resolver: zodResolver(searchFormSchema),
    values: searchFormValues,
  });

  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
  } = useUserDetails(searchedUsername);

  const {
    data: repositories = [],
    isLoading: isRepositoriesLoading,
    isError: isRepositoriesError,
  } = useUserRepositories(searchedUsername);

  const isLoading = isUserLoading || isRepositoriesLoading;
  const hasError = isUserError || isRepositoriesError;

  const sortedRepositories = useMemo(() => {
    return [...repositories].sort((firstRepository, secondRepository) => {
      const orderDirection = sortOrder === "desc" ? -1 : 1;

      return (
        (firstRepository.stargazers_count - secondRepository.stargazers_count) *
        orderDirection
      );
    });
  }, [repositories, sortOrder]);

  function handleSearchUser({ username }) {
    setSearchParams({
      username,
      order: sortOrder,
    });
  }

  function handleSortOrderChange(order) {
    const nextSearchParams = {};

    if (searchedUsername) {
      nextSearchParams.username = searchedUsername;
    }

    nextSearchParams.order = order;

    setSearchParams(nextSearchParams);
  }

  return (
    <HomeContainer>
      <Search
        errorMessage={errors.username?.message}
        isLoading={isLoading}
        onSubmit={handleSubmit(handleSearchUser)}
        onSortOrderChange={handleSortOrderChange}
        registerUsername={register("username")}
        sortOrder={sortOrder}
      />

      {isLoading && (
        <Card>
          <FeedbackMessage>Buscando detalhes do usuário...</FeedbackMessage>
        </Card>
      )}

      {hasError && (
        <Card>
          <FeedbackMessage>
            Não encontramos nenhum usuário com esse nome.
          </FeedbackMessage>
        </Card>
      )}

      {!isLoading && !hasError && !user && (
        <Card>
          <FeedbackMessage>
            Busque um usuário do GitHub para ver avatar, seguidores, seguidos,
            e-mail, bio e repositórios.
          </FeedbackMessage>
        </Card>
      )}

      {!isLoading && !hasError && user && (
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

      {!isLoading && !hasError && user && (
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
                        state={{
                          from: {
                            pathname: "/",
                            search: `?${searchParams.toString()}`,
                          },
                        }}
                      >
                        {repository.name}
                      </Table.Title>

                      <Table.Badge>
                        {repository.private ? "Privado" : "Publico"}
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
