const GITHUB_USERNAME = "GSaiCharanTeja";

export async function fetchGitHubProjects() {
  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch GitHub repositories");
  }

  const repositories = await response.json();

  return repositories
    .filter((repo) => !repo.fork)
    .map((repo) => ({
      id: repo.id,

      title: repo.name,

      description:
        repo.description ||
        "A project developed as part of my software development journey.",

      technologies: repo.language
        ? [repo.language]
        : [],

      links: {
        github: repo.html_url,
        demo: repo.homepage || null,
      },

      stars: repo.stargazers_count,

      updatedAt: repo.updated_at,
    }));
}