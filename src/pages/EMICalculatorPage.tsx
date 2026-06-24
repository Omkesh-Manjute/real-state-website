import { useState, useMemo } from 'react';
import { Calculator, TrendingDown, TrendingUp, Info } from 'lucide-react';

export default function EMICalculatorPage() {
  const [propertyPrice, setPropertyPrice] = useState(3500000);
  const [downPayment, setDownPayment] = useState(700000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const loanAmount = propertyPrice - downPayment;

  const emiResult = useMemo(() => {
    if (loanAmount <= 0 || interestRate <= 0 || tenure <= 0) return { emi: 0, totalInterest: 0, totalPayment: 0 };

    const monthlyRate = interestRate / 12 / 100;
    const months = tenure * 12;
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - loanAmount;

    return { emi, totalInterest, totalPayment };
  }, [loanAmount, interestRate, tenure]);

  const formatCurrency = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
    return `₹${val.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  };

  const yearlyBreakdown = useMemo(() => {
    if (emiResult.emi <= 0) return [];
    const monthlyRate = interestRate / 12 / 100;
    let balance = loanAmount;
    const breakdown = [];
    
    for (let year = 1; year <= Math.min(tenure, 30); year++) {
      let yearInterest = 0;
      let yearPrincipal = 0;
      
      for (let month = 0; month < 12; month++) {
        const interest = balance * monthlyRate;
        const principal = emiResult.emi - interest;
        yearInterest += interest;
        yearPrincipal += principal;
        balance -= principal;
      }
      
      breakdown.push({
        year,
        principal: yearPrincipal,
        interest: yearInterest,
        balance: Math.max(0, balance),
      });
    }
    return breakdown;
  }, [emiResult, interestRate, loanAmount, tenure]);

  const principalPercent = emiResult.totalPayment > 0 ? (loanAmount / emiResult.totalPayment) * 100 : 0;
  const interestPercent = emiResult.totalPayment > 0 ? (emiResult.totalInterest / emiResult.totalPayment) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="hero-gradient py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Poppins' }}>
            💰 EMI Calculator
          </h1>
          <p className="text-blue-200">Plan your home purchase with smart calculations</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
                <Calculator size={20} className="text-primary-500" /> Calculate Your EMI
              </h3>

              {/* Property Price */}
              <div className="mb-5">
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-gray-700">Property Price</label>
                  <span className="text-sm font-bold text-primary-500">{formatCurrency(propertyPrice)}</span>
                </div>
                <input
                  type="range"
                  min={100000}
                  max={50000000}
                  step={100000}
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full accent-primary-500"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>₹1L</span><span>₹5 Cr</span>
                </div>
              </div>

              {/* Down Payment */}
              <div className="mb-5">
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-gray-700">Down Payment</label>
                  <span className="text-sm font-bold text-accent-500">{formatCurrency(downPayment)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={propertyPrice * 0.8}
                  step={50000}
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full accent-accent-500"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>₹0</span><span>{formatCurrency(propertyPrice * 0.8)}</span>
                </div>
              </div>

              {/* Interest Rate */}
              <div className="mb-5">
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-gray-700">Interest Rate</label>
                  <span className="text-sm font-bold text-green-600">{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-green-500"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>1%</span><span>20%</span>
                </div>
              </div>

              {/* Tenure */}
              <div className="mb-5">
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-gray-700">Loan Tenure</label>
                  <span className="text-sm font-bold text-purple-600">{tenure} Years</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>1 Year</span><span>30 Years</span>
                </div>
              </div>

              {/* Quick Select */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[5, 10, 15, 20, 25, 30].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTenure(t)}
                    className={`py-2 rounded-lg text-xs font-medium ${
                      tenure === t ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {t}Y
                  </button>
                ))}
              </div>
            </div>

            {/* Loan Eligibility Quick Check */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Info size={18} className="text-blue-500" /> Loan Eligibility
              </h3>
              <p className="text-sm text-gray-500 mb-3">
                Based on your EMI of {formatCurrency(emiResult.emi)}/month, you should have a monthly income of at least:
              </p>
              <div className="bg-green-50 rounded-xl p-4 text-center">
                <p className="text-sm text-green-600 mb-1">Minimum Monthly Income</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(emiResult.emi * 3)}</p>
                <p className="text-xs text-green-500 mt-1">(Assuming 30% EMI-to-income ratio)</p>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-3 space-y-4">
            {/* EMI Result */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-900 mb-5">Your Monthly EMI</h3>
              <div className="text-center mb-6">
                <p className="text-5xl font-bold text-primary-500 mb-1" style={{ fontFamily: 'Poppins' }}>
                  {formatCurrency(emiResult.emi)}
                </p>
                <p className="text-gray-400 text-sm">per month for {tenure} years</p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-blue-400 mb-1">Loan Amount</p>
                  <p className="text-lg font-bold text-blue-600">{formatCurrency(loanAmount)}</p>
                </div>
                <div className="bg-amber-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-amber-400 mb-1">Total Interest</p>
                  <p className="text-lg font-bold text-amber-600">{formatCurrency(emiResult.totalInterest)}</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-green-400 mb-1">Total Payment</p>
                  <p className="text-lg font-bold text-green-600">{formatCurrency(emiResult.totalPayment)}</p>
                </div>
              </div>

              {/* Visual Breakdown */}
              <div className="mb-4">
                <div className="flex h-8 rounded-full overflow-hidden">
                  <div
                    className="bg-primary-500 transition-all flex items-center justify-center"
                    style={{ width: `${principalPercent}%` }}
                  >
                    <span className="text-white text-xs font-medium">{principalPercent.toFixed(0)}%</span>
                  </div>
                  <div
                    className="bg-accent-500 transition-all flex items-center justify-center"
                    style={{ width: `${interestPercent}%` }}
                  >
                    <span className="text-white text-xs font-medium">{interestPercent.toFixed(0)}%</span>
                  </div>
                </div>
                <div className="flex justify-between mt-2">
                  <span className="flex items-center gap-1.5 text-sm text-gray-600">
                    <span className="w-3 h-3 rounded-full bg-primary-500" /> Principal ({formatCurrency(loanAmount)})
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-gray-600">
                    <span className="w-3 h-3 rounded-full bg-accent-500" /> Interest ({formatCurrency(emiResult.totalInterest)})
                  </span>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-green-500" /> Compare Tenures
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left p-3 text-xs font-semibold text-gray-500">Tenure</th>
                      <th className="text-center p-3 text-xs font-semibold text-gray-500">Monthly EMI</th>
                      <th className="text-center p-3 text-xs font-semibold text-gray-500">Total Interest</th>
                      <th className="text-center p-3 text-xs font-semibold text-gray-500">Total Payment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[5, 10, 15, 20, 25, 30].map((t) => {
                      const mRate = interestRate / 12 / 100;
                      const months = t * 12;
                      const e = (loanAmount * mRate * Math.pow(1 + mRate, months)) / (Math.pow(1 + mRate, months) - 1);
                      const tp = e * months;
                      const ti = tp - loanAmount;
                      return (
                        <tr key={t} className={`border-t border-gray-50 ${t === tenure ? 'bg-primary-50' : ''}`}>
                          <td className="p-3 text-sm font-medium text-gray-900">{t} Years</td>
                          <td className="p-3 text-sm text-center font-bold text-primary-500">{formatCurrency(e)}</td>
                          <td className="p-3 text-sm text-center text-amber-600">{formatCurrency(ti)}</td>
                          <td className="p-3 text-sm text-center text-gray-700">{formatCurrency(tp)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Year-wise Breakdown */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingDown size={18} className="text-blue-500" /> Year-wise Breakdown
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left p-2.5 text-xs font-semibold text-gray-500">Year</th>
                      <th className="text-center p-2.5 text-xs font-semibold text-gray-500">Principal</th>
                      <th className="text-center p-2.5 text-xs font-semibold text-gray-500">Interest</th>
                      <th className="text-center p-2.5 text-xs font-semibold text-gray-500">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {yearlyBreakdown.map((row) => (
                      <tr key={row.year} className="border-t border-gray-50">
                        <td className="p-2.5 text-sm font-medium text-gray-900">{row.year}</td>
                        <td className="p-2.5 text-sm text-center text-primary-500">{formatCurrency(row.principal)}</td>
                        <td className="p-2.5 text-sm text-center text-amber-500">{formatCurrency(row.interest)}</td>
                        <td className="p-2.5 text-sm text-center text-gray-600">{formatCurrency(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
