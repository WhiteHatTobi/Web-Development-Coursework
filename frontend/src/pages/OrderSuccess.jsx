import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircleIcon } from '../components/Icons';
import PaymentMethodDisplay from '../components/PaymentMethodDisplay';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, orderTotal, paymentMethod, transactionId } = location.state || {};



  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="max-w-md mx-auto text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon className="w-8 h-8 text-green-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h1>
          
          <p className="text-gray-600 mb-6">
            Thank you for your purchase. Your order has been successfully placed and is being processed.
          </p>
          
          {orderId && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-2">Order Number</p>
              <p className="text-lg font-semibold text-gray-900">#{orderId}</p>
              {orderTotal && (
                <p className="text-sm text-gray-600 mt-1">
                  Total: ${orderTotal.toFixed(2)}
                </p>
              )}
              {paymentMethod && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-center">
                    <PaymentMethodDisplay 
                      method={paymentMethod} 
                      className="text-sm"
                    />
                  </div>
                  {transactionId && (
                    <p className="text-xs text-gray-500 mt-1">
                      Transaction ID: {transactionId}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
          
          <div className="space-y-3">
            <p className="text-sm text-gray-600">
              You will receive an email confirmation with order details and tracking information.
            </p>
            <p className="text-sm text-gray-600">
              Estimated delivery: 3-5 business days
            </p>
          </div>
          
          <div className="mt-8 space-y-3">
            <button
              onClick={() => navigate('/profile')}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View Order History
            </button>
            
            <button
              onClick={() => navigate('/products')}
              className="w-full bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess; 