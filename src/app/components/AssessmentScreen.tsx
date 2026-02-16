import { useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface AssessmentScreenProps {
  onBack: () => void;
  onGenerateScore: (data: AssessmentData) => void;
}

export interface AssessmentData {
  monthlyIncome: string;
  debtRatio: string;
  latePayments: string;
  creditUtilization: string;
  dependents: string;
  loanAmount: string;
  employmentLength: string;
}

export function AssessmentScreen({ onBack, onGenerateScore }: AssessmentScreenProps) {
  const [formData, setFormData] = useState<AssessmentData>({
    monthlyIncome: '',
    debtRatio: '',
    latePayments: '',
    creditUtilization: '',
    dependents: '',
    loanAmount: '',
    employmentLength: '',
  });

  const handleChange = (field: keyof AssessmentData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerateScore(formData);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-slate-900 mb-2">
            New Borrower Assessment
          </h1>
          <p className="text-slate-600">
            Enter applicant information to generate an AI-powered credit risk score
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="bg-white border-slate-200 shadow-sm mb-6">
            <div className="p-6 border-b border-slate-200">
              <h2 className="font-semibold text-slate-900">Financial Information</h2>
              <p className="text-sm text-slate-500 mt-1">
                Provide the applicant's financial details for assessment
              </p>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="monthlyIncome">Monthly Income (USD)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500">
                      $
                    </span>
                    <Input
                      id="monthlyIncome"
                      type="number"
                      placeholder="5000"
                      value={formData.monthlyIncome}
                      onChange={(e) => handleChange('monthlyIncome', e.target.value)}
                      className="pl-7 bg-white border-slate-300"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="loanAmount">Loan Amount Requested (USD)</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500">
                      $
                    </span>
                    <Input
                      id="loanAmount"
                      type="number"
                      placeholder="15000"
                      value={formData.loanAmount}
                      onChange={(e) => handleChange('loanAmount', e.target.value)}
                      className="pl-7 bg-white border-slate-300"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="debtRatio">Debt-to-Income Ratio (%)</Label>
                  <div className="relative">
                    <Input
                      id="debtRatio"
                      type="number"
                      placeholder="35"
                      min="0"
                      max="100"
                      value={formData.debtRatio}
                      onChange={(e) => handleChange('debtRatio', e.target.value)}
                      className="bg-white border-slate-300"
                      required
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500">
                      %
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">Total monthly debt / Monthly income</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="creditUtilization">Credit Utilization (%)</Label>
                  <div className="relative">
                    <Input
                      id="creditUtilization"
                      type="number"
                      placeholder="25"
                      min="0"
                      max="100"
                      value={formData.creditUtilization}
                      onChange={(e) => handleChange('creditUtilization', e.target.value)}
                      className="bg-white border-slate-300"
                      required
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500">
                      %
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">Credit used / Total credit available</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="latePayments">Number of Late Payments (Last 12 Months)</Label>
                  <Input
                    id="latePayments"
                    type="number"
                    placeholder="0"
                    min="0"
                    value={formData.latePayments}
                    onChange={(e) => handleChange('latePayments', e.target.value)}
                    className="bg-white border-slate-300"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="employmentLength">Employment Length (Years)</Label>
                  <Input
                    id="employmentLength"
                    type="number"
                    placeholder="3"
                    min="0"
                    step="0.5"
                    value={formData.employmentLength}
                    onChange={(e) => handleChange('employmentLength', e.target.value)}
                    className="bg-white border-slate-300"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dependents">Number of Dependents</Label>
                  <Input
                    id="dependents"
                    type="number"
                    placeholder="0"
                    min="0"
                    value={formData.dependents}
                    onChange={(e) => handleChange('dependents', e.target.value)}
                    className="bg-white border-slate-300"
                    required
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-sm">
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 mb-1">
                    AI-Powered Credit Assessment
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">
                    Our explainable AI model will analyze the applicant's financial profile
                    and generate a comprehensive credit risk score with transparent reasoning.
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full md:w-auto text-base h-12 px-8"
                    style={{ backgroundColor: '#0f4c81' }}
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate AI Credit Score
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex gap-3">
              <svg
                className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5"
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
                <div className="text-sm font-medium text-amber-900">Data Privacy Notice</div>
                <div className="text-xs text-amber-700 mt-1">
                  All applicant information is encrypted and processed in compliance with GDPR,
                  FCRA, and other financial regulations. This assessment is for internal
                  evaluation only.
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
