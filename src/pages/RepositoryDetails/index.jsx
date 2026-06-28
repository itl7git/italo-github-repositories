import { Link, useLocation, useParams } from "react-router";
import { ArrowLeft, ExternalLink, Star } from "lucide-react";
import { Card } from "../../components/ui/Card";
import { useRepositoryDetails } from "../../hooks/use-repository-details";
import {
  BackLink,
  FeedbackMessage,
  GithubLink,
  LanguageValue,
  RepositoryDetailsContainer,
  RepositoryHeader,
  RepositoryStat,
  RepositoryStats,
  RepositoryTitle,
} from "./styles";
import { languageColors } from "../../utils/util";

export function RepositoryDetails() {
  const { owner, repo } = useParams();
  const location = useLocation();
  const fullName = owner && repo ? `${owner}/${repo}` : "";
  const backTo = location.state?.from ?? "/";
  const {
    data: repository,
    isLoading,
    isError,
  } = useRepositoryDetails(fullName);

  return (
    <RepositoryDetailsContainer>
      <BackLink as={Link} to={backTo}>
        <ArrowLeft size={18} />
        Voltar para a busca
      </BackLink>

      {isLoading && (
        <Card>
          <FeedbackMessage>
            Carregando detalhes do repositório...
          </FeedbackMessage>
        </Card>
      )}

      {isError && (
        <Card>
          <FeedbackMessage>
            Não conseguimos carregar os detalhes desse repositório.
          </FeedbackMessage>
        </Card>
      )}

      {!isLoading && !isError && repository && (
        <Card>
          <RepositoryHeader>
            <RepositoryTitle>
              <h1>{repository.name}</h1>
              <p>
                {repository.description ||
                  "Esse repositório não possui descrição."}
              </p>
            </RepositoryTitle>

            <GithubLink
              href={repository.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={18} />
              Abrir no GitHub
            </GithubLink>
          </RepositoryHeader>

          <RepositoryStats>
            <RepositoryStat>
              <span>Estrelas</span>
              <strong>
                <Star size={20} />
                {repository.stargazers_count}
              </strong>
            </RepositoryStat>

            <RepositoryStat>
              <span>Linguagem</span>
              <LanguageValue $color={languageColors[repository.language]}>
                {repository.language || "Não informada"}
              </LanguageValue>
            </RepositoryStat>
          </RepositoryStats>
        </Card>
      )}
    </RepositoryDetailsContainer>
  );
}
