import React from 'react';
import { formatDateToDDMMYYYY } from '../helper';
import { Expense } from '../types';

interface DailyTotal {
  date: string;
  total: number;
  count: number;
  expenses: Expense[];
}

interface DailyTotalsSectionProps {
  dailyTotals: DailyTotal[];
  grandTotal: number;
}

const DailyTotalCard: React.FC<{ dailyTotal: DailyTotal }> = React.memo(({ dailyTotal }) => (
  <div className="daily-total-card">
    <div className="daily-date">
      {formatDateToDDMMYYYY(new Date(dailyTotal.date))}
    </div>
    <div className="daily-amount">
      ₹{dailyTotal.total.toFixed(2)}
    </div>
    <div className="daily-count">
      {dailyTotal.count} {dailyTotal.count === 1 ? 'entry' : 'entries'}
    </div>
  </div>
));

DailyTotalCard.displayName = 'DailyTotalCard';

const DailyTotalsSection: React.FC<DailyTotalsSectionProps> = React.memo(({ 
  dailyTotals, 
  grandTotal 
}) => {
  return (
    <div className="daily-totals-section">
      <div className="totals-header">
        <h2>Daily Totals</h2>
        <div className="grand-total">
          <span className="grand-total-label">Grand Total: </span>
          <span className="grand-total-amount">₹{grandTotal.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="daily-totals-grid">
        {dailyTotals.map((dailyTotal) => (
          <DailyTotalCard key={dailyTotal.date} dailyTotal={dailyTotal} />
        ))}
      </div>
      
      {dailyTotals.length === 0 && (
        <div className="no-data">
          <span className="material-symbols-outlined">receipt_long</span>
          <p>No expenses found for the selected criteria</p>
        </div>
      )}
    </div>
  );
});

DailyTotalsSection.displayName = 'DailyTotalsSection';

export default DailyTotalsSection;
