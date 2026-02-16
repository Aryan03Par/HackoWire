import {
  LayoutDashboard,
  FileText,
  Users,
  Brain,
  Shield,
  Settings,
  LogOut,
  TrendingUp,
  Bell,
  Search,
} from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface MainDashboardProps {
  onNavigate: (screen: string) => void;
}

const recentApplications = [
  { name: 'Sarah Johnson', score: 742, risk: 'Low', amount: '$15,000', status: 'Approved' },
  { name: 'Michael Chen', score: 658, risk: 'Medium', amount: '$8,500', status: 'Review' },
  { name: 'Emma Williams', score: 801, risk: 'Low', amount: '$25,000', status: 'Approved' },
  { name: 'James Martinez', score: 521, risk: 'High', amount: '$12,000', status: 'Rejected' },
  { name: 'Lisa Anderson', score: 689, risk: 'Medium', amount: '$10,000', status: 'Review' },
  { name: 'David Brown', score: 778, risk: 'Low', amount: '$18,000', status: 'Approved' },
];

const riskDistribution = [
  { name: 'Low Risk', value: 62, color: '#10b981' },
  { name: 'Medium Risk', value: 28, color: '#f59e0b' },
  { name: 'High Risk', value: 10, color: '#ef4444' },
];

export function MainDashboard({ onNavigate }: MainDashboardProps) {
  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0f4c81' }}>
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold text-slate-900">Credit Risk Engine</div>
              <div className="text-xs text-slate-500">Enterprise v2.1</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
            style={{ backgroundColor: '#0f4c81', color: 'white' }}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('assessment')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors"
          >
            <FileText className="w-5 h-5" />
            New Assessment
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors">
            <Users className="w-5 h-5" />
            Borrowers
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors">
            <Brain className="w-5 h-5" />
            Model Insights
          </button>
          <button
            onClick={() => onNavigate('fairness')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors"
          >
            <Shield className="w-5 h-5" />
            Fairness Monitor
          </button>
          <button
            onClick={() => onNavigate('impact')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors"
          >
            <TrendingUp className="w-5 h-5" />
            Business Impact
          </button>
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100 text-sm font-medium transition-colors">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Dashboard Overview</h1>
              <p className="text-sm text-slate-500 mt-1">Welcome back, Financial Analyst</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search applications..."
                  className="pl-10 w-64 bg-slate-50 border-slate-200"
                />
              </div>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
                FA
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="p-6 bg-white border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  +5.2%
                </span>
              </div>
              <div className="text-3xl font-semibold text-slate-900 mb-1">698</div>
              <div className="text-sm text-slate-500">Average Credit Score</div>
            </Card>

            <Card className="p-6 bg-white border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  +2.8%
                </span>
              </div>
              <div className="text-3xl font-semibold text-slate-900 mb-1">76.4%</div>
              <div className="text-sm text-slate-500">Approval Rate</div>
            </Card>

            <Card className="p-6 bg-white border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  -1.2%
                </span>
              </div>
              <div className="text-3xl font-semibold text-slate-900 mb-1">3.8%</div>
              <div className="text-sm text-slate-500">Default Risk</div>
            </Card>

            <Card className="p-6 bg-white border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  +12
                </span>
              </div>
              <div className="text-3xl font-semibold text-slate-900 mb-1">248</div>
              <div className="text-sm text-slate-500">Active Applications</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Risk Distribution */}
            <Card className="lg:col-span-1 p-6 bg-white border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-4">Risk Distribution</h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {riskDistribution.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-slate-600">{item.name}</span>
                    </div>
                    <span className="font-medium text-slate-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Model Performance */}
            <Card className="lg:col-span-2 p-6 bg-white border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-4">Model Performance Metrics</h3>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <div className="text-sm text-slate-500 mb-2">ROC-AUC Score</div>
                  <div className="text-3xl font-semibold text-slate-900 mb-1">0.89</div>
                  <div className="text-xs text-green-600 font-medium">Excellent</div>
                  <div className="mt-3 bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-green-500 h-full" style={{ width: '89%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-2">Precision</div>
                  <div className="text-3xl font-semibold text-slate-900 mb-1">0.84</div>
                  <div className="text-xs text-green-600 font-medium">Very Good</div>
                  <div className="mt-3 bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-green-500 h-full" style={{ width: '84%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-2">Recall</div>
                  <div className="text-3xl font-semibold text-slate-900 mb-1">0.82</div>
                  <div className="text-xs text-green-600 font-medium">Very Good</div>
                  <div className="mt-3 bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-green-500 h-full" style={{ width: '82%' }}></div>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-blue-900">Model performing above benchmark</div>
                    <div className="text-xs text-blue-700 mt-1">Last validated: February 14, 2026</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Applications Table */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">Recent Applications</h3>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-sm"
                  onClick={() => onNavigate('assessment')}
                >
                  New Assessment
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Credit Score
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Risk Level
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Loan Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {recentApplications.map((app, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-white text-xs font-medium">
                            {app.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-slate-900">{app.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-semibold text-slate-900">{app.score}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge
                          className={`
                            ${app.risk === 'Low' ? 'bg-green-100 text-green-700 border-green-200' : ''}
                            ${app.risk === 'Medium' ? 'bg-orange-100 text-orange-700 border-orange-200' : ''}
                            ${app.risk === 'High' ? 'bg-red-100 text-red-700 border-red-200' : ''}
                            border
                          `}
                        >
                          {app.risk} Risk
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-slate-900">
                        {app.amount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge
                          className={`
                            ${app.status === 'Approved' ? 'bg-green-100 text-green-700 border-green-200' : ''}
                            ${app.status === 'Review' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' : ''}
                            ${app.status === 'Rejected' ? 'bg-red-100 text-red-700 border-red-200' : ''}
                            border
                          `}
                        >
                          {app.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}
