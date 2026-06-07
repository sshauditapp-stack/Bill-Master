
import React from 'react';
import { useShopSettings } from '@/contexts/ShopSettingsContext';

const Invoice = React.forwardRef(({ items, customerInfo, subtotal, discount, discountType, discountValue, tax, total, invoiceNumber, paymentMethod, paymentId }, ref) => {
  const { settings } = useShopSettings();
  const shopAddressLines = settings.address?.split(', ') || [];

  return (
    <div ref={ref} className="thermal-receipt">
      {/* Shop Header */}
      <div className="text-center mb-2">
        <p className="text-sm font-bold uppercase tracking-wide">{settings.shopName}</p>
        {shopAddressLines.map((line, i) => <p key={i}>{line}</p>)}
        {settings.phone && <p>Ph: {settings.phone}</p>}
        {settings.gstNo && <p>GSTIN: {settings.gstNo}</p>}
        {Object.entries(settings.customFields || {}).map(([k, v]) => (
          <p key={k}>{k}: {v}</p>
        ))}
      </div>

      <div className="dashed-divider" />

      <div className="mb-1">
        <p>Bill No: {invoiceNumber}</p>
        <p>Date: {new Date().toLocaleDateString('en-IN')}</p>
      </div>

      {customerInfo && (
        <div className="mb-1">
          <p>Cust: {customerInfo.name}</p>
          <p>Ph: {customerInfo.phone}</p>
        </div>
      )}

      <div className="dashed-divider" />

      {/* Items */}
      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left">Item</th>
            <th className="text-center">Q</th>
            <th className="text-right">Amt</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>
                <span>{item.name}</span>
                {item.size && <span className="text-gray-600"> [{item.size}]</span>}
                {item.reference_number && <span className="text-gray-500"> #{item.reference_number}</span>}
                <br />
                <span className="text-gray-500">{settings.currency.symbol}{item.price.toFixed(2)} x {item.quantity}</span>
              </td>
              <td className="text-center align-top">{item.quantity}</td>
              <td className="text-right align-top">{settings.currency.symbol}{(item.price * item.quantity).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="dashed-divider" />

      {/* Totals */}
      <div className="space-y-0.5">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{settings.currency.symbol}{subtotal.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between">
            <span>Discount{discountType === 'percent' ? ` (${discountValue}%)` : ''}</span>
            <span>-{settings.currency.symbol}{discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Tax ({(settings.taxRate * 100).toFixed(0)}%)</span>
          <span>{settings.currency.symbol}{tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold">
          <span>TOTAL</span>
          <span>{settings.currency.symbol}{total.toFixed(2)}</span>
        </div>
      </div>

      <div className="dashed-divider" />

      <p>Pay: {paymentMethod}{paymentId ? ` | ${paymentId}` : ''}</p>

      {settings.returnPolicy && (
        <>
          <div className="dashed-divider" />
          <p className="text-center" style={{wordBreak:'break-word'}}>{settings.returnPolicy}</p>
        </>
      )}

      <div className="text-center mt-2">
        <p>** Thank You **</p>
        <p>Visit Again!</p>
      </div>
    </div>
  );
});

Invoice.displayName = 'Invoice';
export default Invoice;
