import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Payment.css";
import { useSelector } from "react-redux";

const Payment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const { transactions } = useSelector((state) => state.applications);

  if (!localStorage.getItem("token")) {
    navigate("/signin");
    return null;
  }

  if (
    transactions.some(
      (txn) => txn.application._id === id && txn.status === "paid"
    )
  ) {
    return (
      <div className="payment-container">
        <div className="already-paid-message">
          Payment is Done. Thank you!
        </div>
      </div>
    );
  }

  const handlePayment = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication required. Please log in again.");
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}/applied/pay`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          paidAmount: 499,
          applicationId: id,
          paymentMethod,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Payment failed! Please try again.");
      }

      await res.json();
      setSuccess("Payment successful! 🎉");
      setTimeout(() => {
        window.location.href = "/profile";
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2 className="payment-title">Complete Your Payment</h2>

        {error && <div className="payment-error">❌ {error}</div>}
        {success && <div className="payment-success">✅ {success}</div>}

        <div className="payment-amount">499</div>

        <div className="payment-methods">
          <div
            className={`payment-method ${paymentMethod === "card" ? "active" : ""}`}
            onClick={() => setPaymentMethod("card")}
          >
            <div className="payment-method-icon">💳</div>
            <div className="payment-method-name">Card</div>
          </div>

          <div
            className={`payment-method ${paymentMethod === "upi" ? "active" : ""}`}
            onClick={() => setPaymentMethod("upi")}
          >
            <div className="payment-method-icon">📱</div>
            <div className="payment-method-name">UPI</div>
          </div>

          <div
            className={`payment-method ${paymentMethod === "netbanking" ? "active" : ""}`}
            onClick={() => setPaymentMethod("netbanking")}
          >
            <div className="payment-method-icon">🏦</div>
            <div className="payment-method-name">Net Banking</div>
          </div>
        </div>

        <div className="payment-details">
          <h3 className="payment-details-title">Payment Details</h3>
          <ul className="payment-details-list">
            <li className="payment-details-item">Application Fee: ₹5000</li>
            <li className="payment-details-item">Payment Method: {paymentMethod}</li>
            <li className="payment-details-item">This is a one-time payment</li>
          </ul>
        </div>

        <button
          onClick={handlePayment}
          className="payment-button"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="payment-loading"></span>
              Processing...
            </>
          ) : (
            <>Pay ₹499</>
          )}
        </button>

        <div className="payment-security">Secure & Encrypted Payment</div>
      </div>
    </div>
  );
};

export default Payment;
