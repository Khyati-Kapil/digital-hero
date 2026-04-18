import { analytics, prizePools } from "@/lib/mock-data";
import HomeShell from "@/components/home/HomeShell";

export default function Home() {
  const livePool = prizePools.totalPool;
  const totalDonated = analytics.totalCharityContributionsUSD;
  const activeUsers = analytics.activeSubscribers;
  const jackpot = prizePools.tier5;

  return (
    <HomeShell
      totalDonated={totalDonated}
      activeUsers={activeUsers}
      jackpot={jackpot}
      livePool={livePool}
    />
  );
}
