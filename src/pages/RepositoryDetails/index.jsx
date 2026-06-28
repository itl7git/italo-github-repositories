import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import axios from "axios";
import { ArrowLeft, ExternalLink, Star } from "lucide-react";
import { Card } from "../../components/ui/Card";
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

export function RepositoryDetails() {
  const { owner, repo } = useParams();
  const [repository, setRepository] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadRepositoryDetails() {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const response = await axios.get(
          `https://api.github.com/repos/${owner}/${repo}`,
        );

        setRepository(response.data);
      } catch {
        setRepository(null);
        setErrorMessage(
          "Não conseguimos carregar os detalhes desse repositório.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadRepositoryDetails();
  }, [owner, repo]);

  return (
    <RepositoryDetailsContainer>
      <BackLink as={Link} to="/">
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

      {errorMessage && (
        <Card>
          <FeedbackMessage>{errorMessage}</FeedbackMessage>
        </Card>
      )}

      {!isLoading && repository && (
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
