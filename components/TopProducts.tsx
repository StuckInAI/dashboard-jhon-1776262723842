const products = [
  { name: 'Enterprise License', revenue: '$45,800', units: 51, trend: 12 },
  { name: 'Pro Plan', revenue: '$28,200', units: 94, trend: 8 },
  { name: 'Starter Pack', revenue: '$12,300', units: 251, trend: -3 },
  { name: 'Add-on Module', revenue: '$9,450', units: 63, trend: 21 },
  { name: 'Consulting Hour', revenue: '$6,100', units: 29, trend: 5 },
];

export default function TopProducts() {
  const maxRevenue = 45800;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-white">Top Products</h2>
          <p className="text-sm text-gray-400">By revenue this month</p>
        </div>
        <button className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          See all →
        </button>
      </div>

      <div className="space-y-4">
        {products.map((product, index) => {
          const revenueNum = parseFloat(product.revenue.replace(/[$,]/g, ''));
          const pct = Math.round((revenueNum / maxRevenue) * 100);
          return (
            <div key={product.name} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-600 w-4">{index + 1}</span>
                  <span className="text-sm text-white font-medium">{product.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-medium ${
                      product.trend >= 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {product.trend >= 0 ? '+' : ''}{product.trend}%
                  </span>
                  <span className="text-sm font-semibold text-white">{product.revenue}</span>
                </div>
              </div>
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-xs text-gray-500">{product.units} units sold</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
