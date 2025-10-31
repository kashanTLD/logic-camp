import React from 'react';

type Props = {
  totalAmount?: number;
  salePrice?: number;
  monthlyRecurringAmount?: number;
  monthlyRecurringDate?: string | number;
};

const FinancialsCard: React.FC<Props> = ({ totalAmount, salePrice, monthlyRecurringAmount, monthlyRecurringDate }) => {
  return (
    <div className="bg-black/20 rounded-md border border-white/10 p-4 hover:border-white/20 hover:shadow-lg hover:shadow-aqua/10 transition-all">
      <div className="text-white font-medium mb-2">Financials</div>
      <div className="text-white/80 text-sm grid grid-cols-1 gap-1">
        <div className="flex items-center justify-between rounded px-2 py-1 hover:bg-white/5 transition-colors">
          <span className="text-white/60">Total Amount</span>
          <span className={typeof totalAmount === 'number' ? 'text-aqua' : 'text-white/50'}>{totalAmount ?? '-'}</span>
        </div>
        <div className="flex items-center justify-between rounded px-2 py-1 hover:bg-white/5 transition-colors">
          <span className="text-white/60">Sale Price</span>
          <span className={typeof salePrice === 'number' ? 'text-aqua' : 'text-white/50'}>{salePrice ?? '-'}</span>
        </div>
        <div className="flex items-center justify-between rounded px-2 py-1 hover:bg-white/5 transition-colors">
          <span className="text-white/60">Monthly Recurring Amount</span>
          <span className={typeof monthlyRecurringAmount === 'number' ? 'text-aqua' : 'text-white/50'}>{monthlyRecurringAmount ?? '-'}</span>
        </div>
        <div className="flex items-center justify-between rounded px-2 py-1 hover:bg-white/5 transition-colors">
          <span className="text-white/60">Monthly Recurring Date</span>
          <span className={monthlyRecurringDate ? 'text-white/80' : 'text-white/50'}>{monthlyRecurringDate ?? '-'}</span>
        </div>
      </div>
    </div>
  );
};

export default FinancialsCard;
