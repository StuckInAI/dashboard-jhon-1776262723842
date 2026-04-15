const orders = [
  { id: '#ORD-8821', customer: 'Alice Johnson', product: 'Pro Plan Subscription', amount: '$299', status: 'Completed', date: 'Jul 14, 2024' },
  { id: '#ORD-8820', customer: 'Bob Martinez', product: 'Enterprise License', amount: '$899', status: 'Processing', date: 'Jul 14, 2024' },
  { id: '#ORD-8819', customer: 'Carol White', product: 'Starter Pack', amount: '$49', status: 'Completed', date: 'Jul 13, 2024' },
  { id: '#ORD-8818', customer: 'David Lee', product: 'Pro Plan Subscription', amount: '$299', status: 'Failed', date: 'Jul 13, 2024' },
  { id: '#ORD-8817', customer: 'Eva Brown', product: 'Add-on Module', amount: '$149', status: 'Completed', date: 'Jul 12, 2024' },
  { id: '#ORD-8816', customer: 'Frank Wilson', product: 'Enterprise License', amount: '$899', status: 'Processing', date: 'Jul 12, 2024' },
];

const statusColors: Record<string, string> = {
  Completed: 'bg-emerald-500/20 text-emerald-400',
  Processing: 'bg-amber-500/20 text-amber-400',
  Failed: 'bg-red-500/20 text-red-400',
};

export default function RecentOrders() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-white">Recent Orders</h2>
          <p className="text-sm text-gray-400">Latest transactions</p>
        </div>
        <button className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          View all →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              {['Order', 'Customer', 'Product', 'Amount', 'Status', 'Date'].map((h) => (
                <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider pb-3 pr-4">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-800/50 transition-colors">
                <td className="py-3 pr-4 text-sm font-mono text-indigo-400">{order.id}</td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-300">
                      {order.customer.charAt(0)}
                    </div>
                    <span className="text-sm text-white">{order.customer}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 text-sm text-gray-400">{order.product}</td>
                <td className="py-3 pr-4 text-sm font-semibold text-white">{order.amount}</td>
                <td className="py-3 pr-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-3 text-sm text-gray-500">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
