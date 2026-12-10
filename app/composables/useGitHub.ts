interface GitHubMember {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string;
  contributions: number;
}

interface GitHubData {
  followers: number;
  stars: number;
  forks: number;
  activity: number[];
  repos: Array<{
    name: string;
    stargazers_count: number;
    forks_count: number;
    description: string | null;
  }>;
  members: GitHubMember[];
  fetchedAt: number;
}

const CACHE_TTL_MS = 60 * 1000;

export function useGitHub() {
  return useFetch<GitHubData>('/api/github', {
    key: 'github-data',
    lazy: true,
    // Return cached data immediately for instant navigation while fresh
    getCachedData(key, nuxtApp) {
      const data = (nuxtApp.payload.data[key] || nuxtApp.static.data[key]) as GitHubData | undefined;
      if (!data || !data.fetchedAt || !data.members?.length) {
        return undefined;
      }

      if (nuxtApp.isHydrating) {
        return data;
      }

      const isExpired = Date.now() - data.fetchedAt > CACHE_TTL_MS;
      if (isExpired) {
        return undefined;
      }

      return data;
    },
  });
}
