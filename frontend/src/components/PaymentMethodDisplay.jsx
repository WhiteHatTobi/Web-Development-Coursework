import React from 'react';
import { FaCreditCard, FaMobile, FaWallet } from 'react-icons/fa';

const PaymentMethodDisplay = ({ method, showLabel = true, className = '' }) => {
  const getPaymentMethodIcon = (method) => {
    switch (method) {
      case 'card':
        return <FaCreditCard className="w-4 h-4" />;
      case 'esewa':
        return <FaMobile className="w-4 h-4" />;
      case 'khalti':
        return <FaWallet className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getPaymentMethodName = (method) => {
    switch (method) {
      case 'card':
        return 'Credit Card';
      case 'esewa':
        return 'eSewa';
      case 'khalti':
        return 'Khalti';
      default:
        return 'Payment';
    }
  };

  const getPaymentMethodColor = (method) => {
    switch (method) {
      case 'card':
        return 'text-blue-600';
      case 'esewa':
        return 'text-green-600';
      case 'khalti':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  if (!method) return null;

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <span className={getPaymentMethodColor(method)}>
        {getPaymentMethodIcon(method)}
      </span>
      {showLabel && (
        <span className={`text-sm font-medium ${getPaymentMethodColor(method)}`}>
          {getPaymentMethodName(method)}
        </span>
      )}
    </div>
  );
};

export default PaymentMethodDisplay; 