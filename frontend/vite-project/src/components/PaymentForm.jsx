import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import api from '../services/api/axios';
import { Button, Form } from 'react-bootstrap';

// Load Stripe outside of component to avoid recreating on every render
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_51SlWIpJTpYHBlLLqP7WQfzpKPHPNDveJgaZXjyC9MpO1WFytnEtxMGLKwni0wB9CsJw4dvKFGwzpWQOUCdeAIspf00ZIUIogsh');

const CheckoutForm = ({ amount, onSuccess, shippingAddress }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    const createPaymentIntent = async () => {
      try {
        const response = await api.post('/checkout/create-payment-intent');
        setClientSecret(response.data.clientSecret);
      } catch (error) {
        console.error('Error creating payment intent:', error);
      }
    };

    if (amount > 0) {
      createPaymentIntent();
    }
  }, [amount]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const cardElement = elements.getElement(CardElement);

    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (error) {
        console.error('Payment failed:', error);
        alert('Payment failed: ' + error.message);
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        // Payment succeeded, now create the order
        await api.post('/checkout/place', {
          shippingAddress,
          paymentIntentId: paymentIntent.id,
        });
        onSuccess();
      }
    } catch (error) {
      console.error('Error processing payment:', error);
      alert('Error processing payment');
    }

    setIsProcessing(false);
  };

  const cardStyle = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Card Details</Form.Label>
        <div style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}>
          <CardElement options={cardStyle} />
        </div>
      </Form.Group>
      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-100"
        variant="primary"
      >
        {isProcessing ? 'Processing...' : `Pay $${(amount / 100).toFixed(2)}`}
      </Button>
    </Form>
  );
};

const PaymentForm = ({ amount, onSuccess, shippingAddress }) => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm
        amount={amount}
        onSuccess={onSuccess}
        shippingAddress={shippingAddress}
      />
    </Elements>
  );
};

export default PaymentForm;