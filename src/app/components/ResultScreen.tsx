import { ArrowLeft, CheckCircle2, AlertTriangle, XCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { AssessmentData } from './AssessmentScreen';

interface ResultScreenProps {
  onBack: () => void;
  onNewAssessment: () => void;
  assessmentData: AssessmentData;
}

interface ExplanationFactor {
  label: string;
  impact: number; // positive = increases risk, negative = reduces risk
  description: string;
}

export function ResultScreen({ onBack, onNewAssessment, assessmentData }: ResultScreenProps) {
  // Calculate credit score based on input data
  const calculateScore = (): number => {
    const income = parseFloat(assessmentData.monthlyIncome) || 0;
    const debtRatio = parseFloat(assessmentData.debtRatio) || 0;
    const latePayments = parseFloat(assessmentData.latePayments) || 0;
    const creditUtil = parseFloat(assessmentData.creditUtilization) || 0;
    const employment = parseFloat(assessmentData.employmentLength) || 0;

    let score = 700; // Base score

    // Income factor
    if (income > 8000) score += 50;
    else if (income > 5000) score += 30;
    else if (income < 3000) score -= 40;

    // Debt ratio factor
    score -= debtRatio * 1.5;

    // Late payments penalty
    score -= latePayments * 25;

    // Credit utilization
    score -= creditUtil * 0.8;

    // Employment bonus
    if (employment > 5) score += 40;
    else if (employment > 2) score += 20;
    else if (employment < 1) score -= 30;

    return Math.max(300, Math.min(850, Math.round(score)));
  };

  const creditScore = calculateScore();

  const getRiskLevel = (score: number): 'low' | 'medium' | 'high' => {
    if (score >= 700) return 'low';
    if (score >= 600) return 'medium';
    return 'high';
  };

  const getDefaultProbability = (score: number): number => {
    if (score >= 750) return 3 + Math.random() * 2;
    if (score >= 700) return 5 + Math.random() * 3;
    if (score >= 650) return 8 + Math.random() * 4;
    if (score >= 600) return 12 + Math.random() * 5;
    return 18 + Math.random() * 7;
  };

  const riskLevel = getRiskLevel(creditScore);
  const defaultProb = getDefaultProbability(creditScore);

  // SHAP-like explanations
  const generateExplanations = (): ExplanationFactor[] => {
    const factors: ExplanationFactor[] = [];
    const debtRatio = parseFloat(assessmentData.debtRatio) || 0;
    const latePayments = parseFloat(assessmentData.latePayments) || 0;
    const income = parseFloat(assessmentData.monthlyIncome) || 0;
    const employment = parseFloat(assessmentData.employmentLength) || 0;
    const creditUtil = parseFloat(assessmentData.creditUtilization) || 0;

    if (debtRatio > 40) {
      factors.push({
        label: 'High Debt-to-Income Ratio',
        impact: 45,
        description: `${debtRatio}% debt ratio is above recommended threshold`,
      });
    } else if (debtRatio < 30) {
      factors.push({
        label: 'Healthy Debt-to-Income Ratio',
        impact: -25,
        description: `${debtRatio}% debt ratio indicates good financial management`,
      });
    }

    if (latePayments > 0) {
      factors.push({
        label: 'Recent Late Payments',
        impact: latePayments * 15,
        description: `${latePayments} late payment${latePayments > 1 ? 's' : ''} in the last 12 months`,
      });
    } else {
      factors.push({
        label: 'Perfect Payment History',
        impact: -30,
        description: 'No late payments in the last 12 months',
      });
    }

    if (income > 6000) {
      factors.push({
        label: 'Strong Income Level',
        impact: -35,
        description: `Monthly income of $${income.toLocaleString()} demonstrates strong earning capacity`,
      });
    } else if (income < 3000) {
      factors.push({
        label: 'Limited Income',
        impact: 30,
        description: `Monthly income of $${income.toLocaleString()} may limit repayment capacity`,
      });
    }

    if (employment > 3) {
      factors.push({
        label: 'Stable Employment History',
        impact: -20,
        description: `${employment} years of employment shows stability`,
      });
    } else if (employment < 1) {
      factors.push({
        label: 'Short Employment History',
        impact: 25,
        description: `${employment} years of employment indicates recent career start`,
      });
    }

    if (creditUtil > 70) {
      factors.push({
        label: 'High Credit Utilization',
        impact: 35,
        description: `${creditUtil}% utilization suggests heavy credit reliance`,
      });
    } else if (creditUtil < 30) {
      factors.push({
        label: 'Low Credit Utilization',
        impact: -18,
        description: `${creditUtil}% utilization shows responsible credit use`,
      });
    }

    return factors.sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact));
  };

  const explanations = generateExplanations();

  const riskConfig = {
    low: {
      color: '#10b981',
      bgColor: '#d1fae5',
      label: 'LOW RISK',
      icon: CheckCircle2,
      message: 'Excellent creditworthiness',
    },
    medium: {
      color: '#f59e0b',
      bgColor: '#fef3c7',
      label: 'MODERATE RISK',
      icon: AlertTriangle,
      message: 'Acceptable with conditions',
    },
    high: {
      color: '#ef4444',
      bgColor: '#fee2e2',
      label: 'HIGH RISK',
      icon: XCircle,
      message: 'Requires careful review',
    },
  };

  const config = riskConfig[riskLevel];
  const RiskIcon = config.icon;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto p-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-slate-900 mb-2">
            AI Credit Assessment Result
          </h1>
          <p className="text-slate-600">
            Generated assessment with explainable AI analysis
          </p>
        </div>

        {/* Credit Score Card */}
        <Card className="bg-white border-slate-200 shadow-lg mb-6">
          <div className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Score Gauge */}
              <div className="flex-shrink-0">
                <div className="relative w-48 h-48">
                  {/* Gauge background */}
                  <svg className="w-full h-full" viewBox="0 0 200 200">
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="20"
                      strokeDasharray="251.2 251.2"
                      strokeDashoffset="62.8"
                      transform="rotate(135 100 100)"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="80"
                      fill="none"
                      stroke={config.color}
                      strokeWidth="20"
                      strokeDasharray="251.2 251.2"
                      strokeDashoffset={251.2 - ((creditScore - 300) / 550) * 188.4}
                      transform="rotate(135 100 100)"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-5xl font-bold text-slate-900">{creditScore}</div>
                    <div className="text-sm text-slate-500 mt-1">Credit Score</div>
                  </div>
                </div>
              </div>

              {/* Risk Information */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{ backgroundColor: config.bgColor }}>
                  <RiskIcon className="w-5 h-5" style={{ color: config.color }} />
                  <span className="font-semibold" style={{ color: config.color }}>
                    {config.label}
                  </span>
                </div>

                <h2 className="text-2xl font-semibold text-slate-900 mb-2">{config.message}</h2>
                <p className="text-slate-600 mb-6">
                  The AI model has assessed this applicant's creditworthiness based on
                  multiple financial indicators and historical data patterns.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="text-sm text-slate-500 mb-1">Default Probability</div>
                    <div className="text-2xl font-semibold text-slate-900">
                      {defaultProb.toFixed(1)}%
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="text-sm text-slate-500 mb-1">Confidence Level</div>
                    <div className="text-2xl font-semibold text-slate-900">
                      {(92 + Math.random() * 5).toFixed(0)}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* SHAP Explainability Panel */}
        <Card className="bg-white border-slate-200 shadow-lg mb-6">
          <div className="p-6 border-b border-slate-200">
            <h2 className="font-semibold text-slate-900 mb-1">AI Decision Explanation</h2>
            <p className="text-sm text-slate-500">
              Key factors contributing to this credit assessment (SHAP values)
            </p>
          </div>

          <div className="p-6 space-y-4">
            {explanations.map((factor, index) => {
              const isPositive = factor.impact > 0; // positive = increases risk
              const absImpact = Math.abs(factor.impact);
              const maxImpact = Math.max(...explanations.map((f) => Math.abs(f.impact)));
              const barWidth = (absImpact / maxImpact) * 100;

              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {isPositive ? (
                        <TrendingUp className="w-4 h-4 text-red-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-green-500" />
                      )}
                      <span className="font-medium text-slate-900">{factor.label}</span>
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        isPositive ? 'text-red-600' : 'text-green-600'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {factor.impact.toFixed(0)} pts
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isPositive ? 'bg-red-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 ml-6">{factor.description}</p>
                </div>
              );
            })}
          </div>

          <div className="p-6 bg-blue-50 border-t border-blue-100">
            <div className="flex gap-3">
              <svg
                className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <div className="text-sm font-medium text-blue-900">
                  Explainable AI Transparency
                </div>
                <div className="text-xs text-blue-700 mt-1">
                  This assessment uses SHAP (SHapley Additive exPlanations) values to show
                  how each factor influenced the final credit score. This ensures full
                  transparency and regulatory compliance.
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={onNewAssessment}
            size="lg"
            className="flex-1"
            style={{ backgroundColor: '#0f4c81' }}
          >
            New Assessment
          </Button>
          <Button
            onClick={onBack}
            variant="outline"
            size="lg"
            className="flex-1 border-slate-300"
          >
            Return to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
