import { ArrowLeft, TrendingUp, DollarSign, Shield, Target } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from 'recharts';

interface ImpactScreenProps {
  onBack: () => void;
}

const comparisonData = [
  { metric: 'Approval Rate', withoutAI: 62, withAI: 76 },
  { metric: 'Default Rate', withoutAI: 8.5, withAI: 3.8 },
  { metric: 'Processing Time (hrs)', withoutAI: 48, withAI: 2 },
  { metric: 'Manual Reviews (%)', withoutAI: 35, withAI: 12 },
];

const monthlyPerformance = [
  { month: 'Aug', revenue: 2.1, losses: 0.42 },
  { month: 'Sep', revenue: 2.3, losses: 0.38 },
  { month: 'Oct', revenue: 2.6, losses: 0.31 },
  { month: 'Nov', revenue: 2.8, losses: 0.28 },
  { month: 'Dec', revenue: 3.1, losses: 0.24 },
  { month: 'Jan', revenue: 3.3, losses: 0.21 },
  { month: 'Feb', revenue: 3.5, losses: 0.19 },
];

const riskAvoided = [
  { category: 'High-risk loans rejected', count: 142, amount: 2.8 },
  { category: 'Early warning flags', count: 89, amount: 1.6 },
  { category: 'Fraud detection', count: 23, amount: 0.9 },
  { category: 'Portfolio optimization', count: 67, amount: 1.1 },
];

export function ImpactScreen({ onBack }: ImpactScreenProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0f4c81' }}>
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-semibold text-slate-900">
              Business Impact Analysis
            </h1>
          </div>
          <p className="text-slate-600">
            Quantifying the value of AI-powered credit risk assessment
          </p>
        </div>

        {/* Key Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">$4.2M</div>
            <div className="text-sm text-green-50">Expected Loss Reduction</div>
            <div className="mt-3 text-xs text-green-50">
              ↑ 62% improvement vs. traditional scoring
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">$6.8M</div>
            <div className="text-sm text-blue-50">Profit Improvement</div>
            <div className="mt-3 text-xs text-blue-50">
              ↑ Annual increase from better lending decisions
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Shield className="w-6 h-6" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">321</div>
            <div className="text-sm text-purple-50">High-Risk Loans Avoided</div>
            <div className="mt-3 text-xs text-purple-50">
              ↓ $6.4M in potential defaults prevented
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Target className="w-6 h-6" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">18,400</div>
            <div className="text-sm text-orange-50">New Customers Approved</div>
            <div className="mt-3 text-xs text-orange-50">
              ↑ Previously underserved populations
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Without AI vs With AI Comparison */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">Performance Comparison</h3>
              <p className="text-sm text-slate-500 mt-1">
                Traditional scoring vs. AI-powered assessment
              </p>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={comparisonData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis
                    type="category"
                    dataKey="metric"
                    width={150}
                    tick={{ fill: '#64748b', fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="withoutAI" fill="#94a3b8" name="Without AI" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="withAI" fill="#0f4c81" name="With AI" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Monthly Revenue & Loss Trend */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">Revenue vs. Loss Trend</h3>
              <p className="text-sm text-slate-500 mt-1">
                Monthly performance since AI implementation (millions $)
              </p>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={monthlyPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    label={{ value: 'Amount ($M)', angle: -90, position: 'insideLeft', style: { fill: '#64748b', fontSize: 12 } }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: '#10b981', r: 5 }}
                    name="Interest Revenue"
                  />
                  <Line
                    type="monotone"
                    dataKey="losses"
                    stroke="#ef4444"
                    strokeWidth={3}
                    dot={{ fill: '#ef4444', r: 5 }}
                    name="Default Losses"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-100">
                <div className="text-xs text-green-900">
                  <strong>Trend:</strong> Revenue increasing 67% while losses decreased 55% over
                  7 months since AI deployment.
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Risk Mitigation Breakdown */}
        <Card className="bg-white border-slate-200 shadow-sm mb-6">
          <div className="p-6 border-b border-slate-200">
            <h3 className="font-semibold text-slate-900">Risk Mitigation Impact</h3>
            <p className="text-sm text-slate-500 mt-1">
              Breakdown of risk avoidance and early detection (Last 90 days)
            </p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {riskAvoided.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-slate-900">{item.category}</span>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-slate-900">
                          {item.count} cases
                        </span>
                        <span className="text-xs text-slate-500 ml-2">
                          (${item.amount}M saved)
                        </span>
                      </div>
                    </div>
                    <div className="bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full"
                        style={{ width: `${(item.count / 142) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900">Total Risk Avoided</span>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-900">321 cases</div>
                  <div className="text-sm text-green-600 font-medium">
                    $6.4M in potential losses prevented
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* ROI Summary */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl mb-6">
          <div className="p-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                <DollarSign className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-semibold mb-2">Return on Investment (ROI)</h2>
                <p className="text-slate-300 mb-6">
                  Comprehensive financial impact since AI implementation (7 months)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Total Investment</div>
                    <div className="text-3xl font-bold">$1.2M</div>
                    <div className="text-xs text-slate-400 mt-1">Platform + Training + Integration</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">Total Returns</div>
                    <div className="text-3xl font-bold text-green-400">$11.0M</div>
                    <div className="text-xs text-slate-400 mt-1">Revenue + Savings Combined</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">ROI</div>
                    <div className="text-3xl font-bold text-green-400">817%</div>
                    <div className="text-xs text-slate-400 mt-1">Exceptional performance</div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                  <div className="text-sm">
                    <strong>Executive Summary:</strong> The AI Credit Risk Engine has delivered
                    exceptional value, achieving a 817% ROI in just 7 months. The platform has
                    enabled safer lending to underserved populations while significantly
                    reducing default rates and operational costs.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Operational Efficiency Gains */}
        <Card className="bg-white border-slate-200 shadow-sm mb-6">
          <div className="p-6 border-b border-slate-200">
            <h3 className="font-semibold text-slate-900">Operational Efficiency Gains</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="p-6">
              <div className="text-4xl font-bold text-slate-900 mb-2">96%</div>
              <div className="text-sm text-slate-600 mb-2">Faster Processing Time</div>
              <p className="text-xs text-slate-500">
                From 48 hours to 2 hours average assessment time
              </p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-slate-900 mb-2">66%</div>
              <div className="text-sm text-slate-600 mb-2">Reduction in Manual Reviews</div>
              <p className="text-xs text-slate-500">
                AI handles routine cases, staff focuses on complex situations
              </p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-slate-900 mb-2">23%</div>
              <div className="text-sm text-slate-600 mb-2">Increase in Approval Rate</div>
              <p className="text-xs text-slate-500">
                Expanded access to credit for qualified underbanked applicants
              </p>
            </div>
          </div>
        </Card>

        <div className="flex gap-4">
          <Button onClick={onBack} variant="outline" className="border-slate-300">
            Return to Dashboard
          </Button>
          <Button style={{ backgroundColor: '#0f4c81' }}>
            Export Report (PDF)
          </Button>
        </div>
      </div>
    </div>
  );
}
