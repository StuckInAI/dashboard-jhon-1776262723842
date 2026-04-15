import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Percent } from 'lucide-react';

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: 'revenue' | 'users' | 'orders' | 'conversion';
};

const iconMap = {
  revenue: DollarSign,
  users: Users,
  orders: ShoppingCart,
  conversion: Percent,
};

const colorMap = {
  revenue: 'bg-indigo-500/20 text-indigo-400',
  users: 'bg-emerald-500/20 text-emerald-400',
  orders: 'bg-amber-500/20 text-amber-400',
  conversion: 'bg-cyan-500/20 text-cyan-400',
};

export default function StatCard({ title, value, change, positive, icon }: StatCardProps) {
  const Icon = iconMap[icon];
  const colorClass = colorMap[icon];

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-4 hover:border-gray-700 transition-colors">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400 font-medium">{title}</p>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorClass}`}>
          <Icon size={18} />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <div className="flex items-center gap-1 mt-1">
          {positive ? (
            <TrendingUp size={14} className="text-emerald-400" />
          ) : (
            <TrendingDown size={14} className="text-red-400" />
          )}
          <span className={`text-xs font-medium ${positive ? 'text-emerald-400' : 'text-red-400'}`}>
            {change}
          </span>
          <span className="text-xs text-gray-500">vs last month</span>
        </div>
      </div>
    </div>
  );
}
