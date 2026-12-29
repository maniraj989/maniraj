import fallbackData from "@/data/github-contributions-fallback.json";

export interface GitHubStats {
  username: string;
  name?: string;
  publicRepos: number;
  followers: number;
  totalContributions: number;
  profileUrl: string;
  isLive: boolean;
  avatarUrl?: string;
  bio?: string;
}

export interface DayContribution {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface WeekContributions {
  days: DayContribution[];
}

export interface MonthLabel {
  label: string;
  colIndex: number;
}

export interface GitHubCalendarResponse {
  total: {
    [year: string]: number | undefined;
    lastYear?: number;
  };
  contributions: DayContribution[];
  cached?: boolean;
}

export interface ContributionMetrics {
  totalContributions: number;
  activeDays: number;
  highestCount: number;
  highestDate: string | null;
  averagePerDay: number;
  longestStreak: number;
  currentStreak: number;
  startDate: string | null;
  endDate: string | null;
}

export function computeContributionMetrics(
  contributions: DayContribution[]
): ContributionMetrics {
  if (!contributions || contributions.length === 0) {
    return {
      totalContributions: 0,
      activeDays: 0,
      highestCount: 0,
      highestDate: null,
      averagePerDay: 0,
      longestStreak: 0,
      currentStreak: 0,
      startDate: null,
      endDate: null,
    };
  }

  let totalContributions = 0;
  let activeDays = 0;
  let highestCount = 0;
  let highestDate: string | null = null;
  let longestStreak = 0;
  let runningStreak = 0;

  for (const day of contributions) {
    const count = day.count || 0;
    totalContributions += count;
    if (count > 0) {
      activeDays++;
      runningStreak++;
      if (runningStreak > longestStreak) {
        longestStreak = runningStreak;
      }
      if (count > highestCount) {
        highestCount = count;
        highestDate = day.date;
      }
    } else {
      runningStreak = 0;
    }
  }

  // Current streak: count backwards from end of calendar (allowing today to be 0 if yesterday was active)
  let currentStreak = 0;
  let idx = contributions.length - 1;
  if (idx >= 0 && (contributions[idx].count || 0) === 0) {
    idx--;
  }
  while (idx >= 0 && (contributions[idx].count || 0) > 0) {
    currentStreak++;
    idx--;
  }

  return {
    totalContributions,
    activeDays,
    highestCount,
    highestDate,
    averagePerDay: Number((totalContributions / contributions.length).toFixed(2)),
    longestStreak,
    currentStreak,
    startDate: contributions[0]?.date ?? null,
    endDate: contributions[contributions.length - 1]?.date ?? null,
  };
}

export function formatContributionsIntoWeeks(contributions: DayContribution[]): WeekContributions[] {
  if (!contributions || contributions.length === 0) {
    return generateContributionGrid(52);
  }

  const weeks: WeekContributions[] = [];
  const chunkSize = 7;

  for (let i = 0; i < contributions.length; i += chunkSize) {
    weeks.push({
      days: contributions.slice(i, i + chunkSize),
    });
  }

  return weeks;
}

export function extractMonthLabels(weeks: WeekContributions[]): MonthLabel[] {
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const labels: MonthLabel[] = [];
  let lastMonth = -1;

  weeks.forEach((week, wIdx) => {
    const sampleDay = week.days[0];
    if (sampleDay && sampleDay.date) {
      const d = new Date(sampleDay.date + "T00:00:00");
      const m = d.getMonth();
      if (m !== lastMonth) {
        labels.push({
          label: monthNames[m],
          colIndex: wIdx,
        });
        lastMonth = m;
      }
    }
  });

  return labels;
}

export function generateContributionGrid(weeks = 52): WeekContributions[] {
  if (fallbackData?.contributions && fallbackData.contributions.length > 0) {
    return formatContributionsIntoWeeks(fallbackData.contributions as DayContribution[]);
  }

  const result: WeekContributions[] = [];
  const today = new Date();

  for (let w = weeks - 1; w >= 0; w--) {
    const days: DayContribution[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(today);
      date.setDate(date.getDate() - (w * 7 + (6 - d)));
      days.push({
        date: date.toISOString().split("T")[0],
        count: 0,
        level: 0,
      });
    }
    result.push({ days });
  }

  return result;
}

export async function fetchGitHubCalendarData(username = "maniraj989"): Promise<{
  contributions: DayContribution[];
  weeks: WeekContributions[];
  totalContributions: number;
  monthLabels: MonthLabel[];
  isCached: boolean;
}> {
  try {
    const isClient = typeof window !== "undefined";
    const endpoint = isClient
      ? `/api/github/calendar?username=${encodeURIComponent(username)}`
      : `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;

    const res = await fetch(endpoint, {
      cache: "no-store",
    });

    if (res.ok) {
      const data: GitHubCalendarResponse = await res.json();
      if (data?.contributions && data.contributions.length > 0) {
        const weeks = formatContributionsIntoWeeks(data.contributions);
        const monthLabels = extractMonthLabels(weeks);
        const total =
          data.total?.lastYear ??
          data.contributions.reduce((acc, c) => acc + (c.count || 0), 0);
        return {
          contributions: data.contributions,
          weeks,
          totalContributions: total,
          monthLabels,
          isCached: Boolean(data.cached),
        };
      }
    }
  } catch (error) {
    console.warn("Could not fetch live GitHub calendar from network, loading cached snapshot:", error);
  }

  const fallback = fallbackData as unknown as GitHubCalendarResponse;
  const weeks = formatContributionsIntoWeeks(fallback.contributions);
  const monthLabels = extractMonthLabels(weeks);
  const total =
    fallback.total?.lastYear ??
    fallback.contributions.reduce((acc, c) => acc + (c.count || 0), 0);

  return {
    contributions: fallback.contributions,
    weeks,
    totalContributions: total,
    monthLabels,
    isCached: true,
  };
}

export async function fetchGitHubUserData(username = "maniraj989"): Promise<GitHubStats | null> {
  if (!username) return null;
  try {
    const isClient = typeof window !== "undefined";
    const endpoint = isClient
      ? `/api/github/calendar?username=${encodeURIComponent(username)}&type=user`
      : `https://api.github.com/users/${encodeURIComponent(username)}`;

    const res = await fetch(endpoint, {
      headers: isClient
        ? undefined
        : {
            "User-Agent": "Portfolio-App",
          },
    });

    if (!res.ok) {
      return null;
    }

    const raw = await res.json();
    const data = isClient ? raw?.user : raw;
    if (!data) return null;

    return {
      username: data.login,
      name: data.name,
      publicRepos: data.public_repos ?? 0,
      followers: data.followers ?? 0,
      totalContributions: 0,
      profileUrl: data.html_url || `https://github.com/${username}`,
      avatarUrl: data.avatar_url,
      bio: data.bio,
      isLive: true,
    };
  } catch {
    return null;
  }
}
