import React from 'react';
import { Input } from '@/components/ui/input';

const BillSummary = ({ subtotal, discount, discountType, discountValue, tax, total, settings, discount_state, onDiscountChange }) => {
  return (
    <div className="border-t pt-4 space-y-2 text-sm">
      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>{settings.currency.symbol}{subtotal.toFixed(2)}</span>
      </div>

      {/* Discount row */}
      <div className="flex items-center justify-between gap-2">
        <span className="shrink-0">Discount</span>
        <div className="flex items-center gap-1 ml-auto">
          <select
            value={discount_state.type}
            onChange={(e) => onDiscountChange(prev => ({ ...prev, type: e.target.value }))}
            className={`text-xs p-1 border rounded ${settings.darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-background border-border'}`}
          >
            <option value="percent">%</option>
            <option value="flat">{settings.currency.symbol}</option>
          </select>
          <Input
            type="number"
            min="0"
            value={discount_state.value}
            onChange={(e) => onDiscountChange(prev => ({ ...prev, value: parseFloat(e.target.value) || 0 }))}
            className="w-16 h-7 text-xs px-1"
          />
          <span className="text-green-600 dark:text-green-400 shrink-0">
            -{settings.currency.symbol}{discount.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="flex justify-between">
        <span>Tax ({(settings.taxRate * 100).toFixed(0)}%)</span>
        <span>{settings.currency.symbol}{tax.toFixed(2)}</span>
      </div>
      <div className="flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>{settings.currency.symbol}{total.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default BillSummary;
