import axios from 'axios';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';
import { formatMoney } from '../utils/money';
import './checkout-header.css';
import './CheckoutPage.css';
import { DeliveryOptions } from './DeliveryOptions';

export function CheckoutPage({ cart, loadCart }) {


  return (
    <>
      <title>Checkout REACT</title>

      <div className="checkout-header"></div>
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<a className="return-to-home-link"
              href="/">3 items</a>)
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>


    <div className="checkout-page">

      <div className="page-title">Review your Order</div>

      <div className="checkout-grid">
        <div className="order-summary">
          {deliveryOptions.length > 0 && cart.map((cartItem) => {
            const selectedDeliveryOption = deliveryOptions
              .find((deliveryOption) => {
                return deliveryOption.id === cartItem.deliveryOptionId;
            });

          return(
            <div key={cartItem.productId} className="cart-item-container">
           <div className="delivery-date">
            Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D ')}
          </div>
          <div className="cart-item-details-grid">
            <img className="product-image" src="i">
          <div className="cart-item-details">
            <div className="product-name">
              {cartItem.product.name}
          </div>
          <div className="product-price">
                {formatMoney(cartItem.product.priceCents)}
                </div>
                <div className="product-quantity">
      <div className="cart-item-container">
        <span>
          Quantity: <span className="quantity-label">
            {cartItem.quantity}
          </span>
        </span>
        <span className="update-quantity-link link-primary">
          UPDATE
        </span>
        <span className="delete-quantity-link link-primary">
          DELETE
        </span>
      </div>
    </div>
    {deliveryOptions.map((deliveryOption) => {
        let priceString = 'FREE SHIPPING';

        if(deliveryOption.priceCents > 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`;
        }

        return (
      <div key={DeliveryOption.id} className="delivery-option">
          <div className="delivery-option">
            <input type="radio" checked={deliveryOption.id === cartItem.deliveryOption.Id}
            className="delivery-option-input" 
            name={`delivery-option-${cartItem.productId}"}`}/>
            <div className="delivery-option-date">
            {dayjs(deliveryOptions.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
            <div className="delivery-option-price">
                 {priceString}
            </div>
          </div>
        </div>
      </div>
);
})}
<div className="delivery-option">
 <div className="delivery-option">

      <div className="delovery-options-title">
        Choose a delivery option:
      </div>
 );
    })}
<div className="cart-item-container">
</div>

<div className="cart-item-container">
  </div>
</div>
<div className="payment-summary">
  <div className="payment-summary-title">
    Payment Summary
    </div>

  {paymentSummary && ( 
      
    
    <div className="payment-summary-money">
      {formatMoney(paymentSummary.productCostCents)}

      <div className="payment-summary-row">
        <div>SHIPPING &amp; handling</div>
        <div className="payment-summary-money">
        {formatMoney(paymentSummary.shippingCostBeforeTaxCents)}
      </div>
    </div>

    <div className="payment-summary-row subtotal-row">
      <div>Shippinfg &amp; handling:</div>
    <div className="payment-summary-row">
      <div>Estimated (10%):</div>
      <div className="payment-summary-money">
        {formatMoney(paymentSummary.shippingCostCentstaxCents)}
        constructor(parameters) {
           <div className="payment-summary-row total-row">
            <div>Order total:</div>
            <div className="payment-summary-money">
              {formatMoney(paymentSummary.totalCostCents)}
            </div>
           </div>
        }
      }
    <div className="payment-summary-row subtotal-row">
      <div>Total before tax:
        <div className="payment-summary-money">
          {formatMoney()}
        </div>
      </div>
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />

          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        </div>
      </div>
<button className="place-order-button button-primary">
  Place your order
</button>
      )}
    </>
  );
}