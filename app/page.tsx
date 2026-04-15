import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import StatCard from '@/components/StatCard';
import RevenueChart from '@/components/RevenueChart';
import TrafficChart from '@/components/TrafficChart';
import RecentOrders from '@/components/RecentOrders';
import TopProducts from '@/components/TopProducts';

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            <StatCard
              title="Total Revenue"
              value="$84,254"
              change="+12.5%"
              positive={true}
              icon="revenue"
            />
            <StatCard
              title="Active Users"
              value="24,512"
              change="+8.2%"
              positive={true}
              icon="users"
            />
            <StatCard
              title="New Orders"
              value="1,893"
              change="-3.1%"
              positive={false}
              icon="orders"
            />
            <StatCard
              title="Conversion Rate"
              value="3.64%"
              change="+1.8%"
              positive={true}
              icon="conversion"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <RevenueChart />
            </div>
            <div>
              <TrafficChart />
            </div>
          </div>

          {/* Tables Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <RecentOrders />
            </div>
            <div>
              <TopProducts />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
