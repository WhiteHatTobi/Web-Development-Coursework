const crypto = require('crypto');

class PaymentService {
  // Process credit card payment
  static async processCardPayment(paymentData, amount) {
    try {
      // In a real application, you would integrate with a payment gateway like Stripe
      // For demo purposes, we'll simulate a successful payment
      
      // Validate card data
      const { cardNumber, cardholderName } = paymentData;
      if (!cardNumber || !cardholderName) {
        throw new Error('Card number and cardholder name are required');
      }
      
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate a transaction ID
      const transactionId = `TXN_${crypto.randomBytes(8).toString('hex').toUpperCase()}`;
      
      return {
        success: true,
        transactionId,
        method: 'card',
        amount,
        status: 'completed',
        message: 'Payment processed successfully',
        details: {
          cardNumber: `****${cardNumber}`,
          cardholderName
        }
      };
    } catch (error) {
      throw new Error('Card payment processing failed');
    }
  }

  // Process eSewa payment
  static async processEsewaPayment(paymentData, amount) {
    try {
      // In a real application, you would integrate with eSewa API
      // For demo purposes, we'll simulate the payment process
      
      const { esewaId, mobileNumber } = paymentData;
      
      // Validate eSewa ID format (usually starts with specific patterns)
      if (!esewaId || esewaId.length < 5) {
        throw new Error('Invalid eSewa ID');
      }
      
      // Validate mobile number (Nepal format)
      const mobileRegex = /^98[0-9]{8}$/;
      if (!mobileRegex.test(mobileNumber)) {
        throw new Error('Invalid mobile number format');
      }
      
      // Simulate eSewa payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate eSewa transaction ID
      const transactionId = `ESEWA_${crypto.randomBytes(8).toString('hex').toUpperCase()}`;
      
      return {
        success: true,
        transactionId,
        method: 'esewa',
        amount,
        status: 'completed',
        message: 'eSewa payment processed successfully',
        details: {
          esewaId,
          mobileNumber: mobileNumber.replace(/(\d{2})(\d{3})(\d{3})(\d{3})/, '$1-$2-$3-$4')
        }
      };
    } catch (error) {
      throw new Error(`eSewa payment failed: ${error.message}`);
    }
  }

  // Process Khalti payment
  static async processKhaltiPayment(paymentData, amount) {
    try {
      // In a real application, you would integrate with Khalti API
      // For demo purposes, we'll simulate the payment process
      
      const { khaltiId, mobileNumber } = paymentData;
      
      // Validate Khalti ID format
      if (!khaltiId || khaltiId.length < 5) {
        throw new Error('Invalid Khalti ID');
      }
      
      // Validate mobile number (Nepal format)
      const mobileRegex = /^98[0-9]{8}$/;
      if (!mobileRegex.test(mobileNumber)) {
        throw new Error('Invalid mobile number format');
      }
      
      // Simulate Khalti payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate Khalti transaction ID
      const transactionId = `KHALTI_${crypto.randomBytes(8).toString('hex').toUpperCase()}`;
      
      return {
        success: true,
        transactionId,
        method: 'khalti',
        amount,
        status: 'completed',
        message: 'Khalti payment processed successfully',
        details: {
          khaltiId,
          mobileNumber: mobileNumber.replace(/(\d{2})(\d{3})(\d{3})(\d{3})/, '$1-$2-$3-$4')
        }
      };
    } catch (error) {
      throw new Error(`Khalti payment failed: ${error.message}`);
    }
  }

  // Main payment processor
  static async processPayment(paymentInfo, amount) {
    const { method } = paymentInfo;
    
    switch (method) {
      case 'card':
        return await this.processCardPayment(paymentInfo, amount);
      case 'esewa':
        return await this.processEsewaPayment(paymentInfo, amount);
      case 'khalti':
        return await this.processKhaltiPayment(paymentInfo, amount);
      default:
        throw new Error('Unsupported payment method');
    }
  }

  // Validate payment data based on method
  static validatePaymentData(paymentInfo) {
    const { method } = paymentInfo;
    
    switch (method) {
      case 'card':
        if (!paymentInfo.cardNumber || !paymentInfo.cardholderName) {
          throw new Error('Card number and cardholder name are required');
        }
        // For security, we only receive last 4 digits, so we validate that
        if (paymentInfo.cardNumber.length !== 4) {
          throw new Error('Invalid card number format');
        }
        break;
      case 'esewa':
        if (!paymentInfo.esewaId || !paymentInfo.mobileNumber) {
          throw new Error('eSewa ID and mobile number are required');
        }
        break;
      case 'khalti':
        if (!paymentInfo.khaltiId || !paymentInfo.mobileNumber) {
          throw new Error('Khalti ID and mobile number are required');
        }
        break;
      default:
        throw new Error('Invalid payment method');
    }
  }
}

module.exports = PaymentService; 