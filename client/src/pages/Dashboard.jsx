// =========================================
// FREEINCOM PROJECT
// PAGE : DASHBOARD
// =========================================

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import StatsCards from "../components/dashboard/StatsCards";
import EarningsChart from "../components/dashboard/EarningsChart";
import RecentActivity from "../components/dashboard/RecentActivity";
import LatestOffers from "../components/dashboard/LatestOffers";
import QuickActions from "../components/dashboard/QuickActions";


export default function Dashboard() {
  return (

    <div className="flex bg-slate-950 text-white min-h-screen">


      <Sidebar />

      

      <main className="flex-1 p-8">



  <Topbar />

<div className="mt-10">

  <h1 className="text-4xl font-bold">
    Welcome Back 👋
  </h1>

  <p className="text-slate-400 mt-2">
    Here's an overview of your account.
  </p>

</div>

<StatsCards />


<EarningsChart />


<RecentActivity />




<LatestOffers />


<QuickActions />

</main>

    </div>

  );
}