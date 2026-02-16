import { ArrowLeft, Shield, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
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

interface FairnessScreenProps {
  onBack: () => void;
}

const approvalByAge = [
  { group: '18-25', rate: 68 },
  { group: '26-35', rate: 74 },
  { group: '36-45', rate: 78 },
  { group: '46-55', rate: 76 },
  { group: '56+', rate: 71 },
];

const approvalByGender = [
  { month: 'Sep', male: 74, female: 76 },
  { month: 'Oct', male: 76, female: 75 },
  { month: 'Nov', male: 75, female: 77 },
  { month: 'Dec', male: 77, female: 76 },
  { month: 'Jan', male: 76, female: 78 },
  { month: 'Feb', male: 78, female: 77 },
];

const fairnessMetrics = [
  {
    name: 'Statistical Parity',
    value: 0.94,
    threshold: 0.80,
    status: 'pass',
    description: 'Approval rates are balanced across demographic groups',
  },
  {
    name: 'Equal Opportunity',
    value: 0.91,
    threshold: 0.80,
    status: 'pass',
    description: 'True positive rates are similar across groups',
  },
  {
    name: 'Disparate Impact Ratio',
    value: 0.88,
    threshold: 0.80,
    status: 'pass',
    description: 'Ratio of approval rates meets regulatory standards',
  },
  {
    name: 'Calibration',
    value: 0.96,
    threshold: 0.90,
    status: 'pass',
    description: 'Model predictions are well-calibrated across groups',
  },
];

export function FairnessScreen({ onBack }: FairnessScreenProps) {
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
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h1 className="text-3xl font-semibold text-slate-900">
              Fairness & Bias Monitoring
            </h1>
          </div>
          <p className="text-slate-600">
            Comprehensive monitoring to ensure fair and unbiased lending decisions
          </p>
        </div>

        {/* Compliance Status Banner */}
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-slate-900 mb-2">
                  ✓ Model Complies with Responsible AI Lending Practices
                </h2>
                <p className="text-slate-700 mb-4">
                  All fairness metrics meet or exceed regulatory requirements. The model
                  demonstrates no significant bias across protected demographic groups.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-green-100 text-green-700 border-green-300 border">
                    FCRA Compliant
                  </Badge>
                  <Badge className="bg-green-100 text-green-700 border-green-300 border">
                    ECOA Compliant
                  </Badge>
                  <Badge className="bg-green-100 text-green-700 border-green-300 border">
                    EU AI Act Ready
                  </Badge>
                  <Badge className="bg-green-100 text-green-700 border-green-300 border">
                    Model Audited: Feb 2026
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Approval Rate by Age Group */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">Approval Rate by Age Group</h3>
              <p className="text-sm text-slate-500 mt-1">
                Distribution shows balanced outcomes across age demographics
              </p>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={approvalByAge}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="group" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    domain={[0, 100]}
                    label={{ value: 'Approval Rate (%)', angle: -90, position: 'insideLeft', style: { fill: '#64748b', fontSize: 12 } }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="rate" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <div className="text-xs text-blue-900">
                  <strong>Analysis:</strong> Approval rates vary by only 10 percentage points
                  across all age groups, indicating fair treatment regardless of age.
                </div>
              </div>
            </div>
          </Card>

          {/* Approval Rate by Gender Over Time */}
          <Card className="bg-white border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-200">
              <h3 className="font-semibold text-slate-900">Approval Rate by Gender (6 Months)</h3>
              <p className="text-sm text-slate-500 mt-1">
                Trend analysis shows consistent parity over time
              </p>
            </div>
            <div className="p-6">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={approvalByGender}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 12 }} />
                  <YAxis
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    domain={[65, 80]}
                    label={{ value: 'Approval Rate (%)', angle: -90, position: 'insideLeft', style: { fill: '#64748b', fontSize: 12 } }}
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
                    dataKey="male"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6', r: 4 }}
                    name="Male Applicants"
                  />
                  <Line
                    type="monotone"
                    dataKey="female"
                    stroke="#ec4899"
                    strokeWidth={2}
                    dot={{ fill: '#ec4899', r: 4 }}
                    name="Female Applicants"
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <div className="text-xs text-blue-900">
                  <strong>Analysis:</strong> Approval rates track closely with minimal variance,
                  demonstrating gender-neutral decision making.
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Fairness Metrics Grid */}
        <Card className="bg-white border-slate-200 shadow-sm mb-6">
          <div className="p-6 border-b border-slate-200">
            <h3 className="font-semibold text-slate-900">Fairness Metrics Dashboard</h3>
            <p className="text-sm text-slate-500 mt-1">
              Quantitative measures of model fairness and bias detection
            </p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fairnessMetrics.map((metric, index) => (
                <div
                  key={index}
                  className="p-5 bg-slate-50 rounded-lg border border-slate-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">{metric.name}</h4>
                      <p className="text-xs text-slate-500">{metric.description}</p>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Current Value</span>
                      <span className="font-semibold text-slate-900">{metric.value.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Required Threshold</span>
                      <span className="font-medium text-slate-700">≥ {metric.threshold.toFixed(2)}</span>
                    </div>
                    <div className="mt-3 bg-white rounded-full h-2 overflow-hidden border border-slate-200">
                      <div
                        className="bg-green-500 h-full rounded-full"
                        style={{ width: `${(metric.value / 1) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Disparate Impact Indicator */}
        <Card className="bg-white border-slate-200 shadow-sm mb-6">
          <div className="p-6 border-b border-slate-200">
            <h3 className="font-semibold text-slate-900">Disparate Impact Analysis</h3>
            <p className="text-sm text-slate-500 mt-1">
              80% rule compliance check (Federal Reserve guidance)
            </p>
          </div>
          <div className="p-6">
            <div className="flex items-center gap-6">
              <div className="flex-1">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">Protected Group Approval Rate</span>
                    <span className="font-semibold text-slate-900">72%</span>
                  </div>
                  <div className="bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full" style={{ width: '72%' }} />
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-600">Reference Group Approval Rate</span>
                    <span className="font-semibold text-slate-900">78%</span>
                  </div>
                  <div className="bg-slate-100 rounded-full h-3 overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-900">Disparate Impact Ratio</span>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-green-600">0.92</span>
                      <Badge className="bg-green-100 text-green-700 border-green-300 border">
                        Pass (≥ 0.80)
                      </Badge>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    Calculation: 72% ÷ 78% = 0.92 (exceeds 80% threshold)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Audit Trail */}
        <Card className="bg-white border-slate-200 shadow-sm">
          <div className="p-6 border-b border-slate-200">
            <h3 className="font-semibold text-slate-900">Recent Fairness Audits</h3>
          </div>
          <div className="divide-y divide-slate-200">
            {[
              {
                date: 'February 10, 2026',
                type: 'Quarterly Compliance Review',
                auditor: 'Internal Risk Team',
                result: 'Passed',
              },
              {
                date: 'January 15, 2026',
                type: 'Model Recalibration',
                auditor: 'AI Ethics Committee',
                result: 'Approved',
              },
              {
                date: 'December 18, 2025',
                type: 'Third-Party Audit',
                auditor: 'Deloitte AI Assurance',
                result: 'Passed',
              },
            ].map((audit, index) => (
              <div key={index} className="p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-slate-900">{audit.type}</div>
                    <div className="text-sm text-slate-500 mt-1">
                      {audit.date} • Auditor: {audit.auditor}
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-green-300 border">
                    {audit.result}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="mt-6">
          <Button onClick={onBack} variant="outline" className="border-slate-300">
            Return to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
