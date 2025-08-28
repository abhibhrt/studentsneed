import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./StudentProfile.css";

const StudentProfile = () => {
  const { myApplications, transactions, loading, error } = useSelector(
    (state) => state.applications
  );
  const colleges = useSelector((state) => state.colleges.items || []);
  const navigate = useNavigate();

  const getCollegeName = (id) => {
    const clg = colleges.find((c) => c._id === id);
    return clg ? clg.name : "N/A";
  };

  const getTransactionForApp = (appId) => {
    return transactions.find((txn) => txn.applicationId === appId);
  };

  if (loading) return <div className="student-profile-loading">Loading...</div>;
  if (error) return <div className="student-profile-error">{error}</div>;

  return (
    <div className="student-profile-container">
      {/* Applications */}
      <h2 className="student-profile-section-title student-profile-applications-title">
        My Applications
      </h2>

      {myApplications.length === 0 ? (
        <div className="student-profile-empty">No applications found.</div>
      ) : (
        myApplications.map((app) => {

          return (
            <div key={app._id} className="student-profile-application-card">
              <h3 className="student-profile-application-title">{app.name}</h3>

              <div className="student-profile-application-detail">
                <span className="student-profile-application-label">Course:</span>
                <span>{app.course}</span>
              </div>

              <div className="student-profile-application-detail">
                <span className="student-profile-application-label">College:</span>
                <span>{getCollegeName(app.college)}</span>
              </div>

              <div className="student-profile-application-detail">
                <span className="student-profile-application-label">Status:</span>
                <span className={`student-profile-application-status ${app.status}`}>
                  {app.status || "Pending"}
                </span>

                {/* Payment buttons */}
                {app.status !== "applied" && (
                  <button
                    onClick={() => navigate(`/payment/${app._id}`)}
                    className="student-profile-pay-button"
                  >
                    Pay Now
                  </button>
                )}
              </div>

              <div className="student-profile-application-detail">
                <span className="student-profile-application-label">Email:</span>
                <span>{app.email}</span>
              </div>

              <div className="student-profile-application-detail">
                <span className="student-profile-application-label">Phone:</span>
                <span>{app.phone}</span>
              </div>

              <div className="student-profile-application-detail">
                <span className="student-profile-application-label">Category:</span>
                <span>{app.category}</span>
              </div>

              <div className="student-profile-application-detail">
                <span className="student-profile-application-label">DOB:</span>
                <span>{new Date(app.dob).toLocaleDateString()}</span>
              </div>

              <div className="student-profile-application-detail">
                <span className="student-profile-application-label">Scholarship:</span>
                <span>{app.scholarship || "None"}</span>
              </div>

              {app.address && (
                <div className="student-profile-application-detail">
                  <span className="student-profile-application-label">Address:</span>
                  <span>
                    {app.address.street}, {app.address.city}, {app.address.state} -{" "}
                    {app.address.zip}
                  </span>
                </div>
              )}
            </div>
          );
        })
      )}

      {/* Transactions */}
      <h2 className="student-profile-section-title student-profile-transactions-title">
        My Transactions
      </h2>

      {transactions.length === 0 ? (
        <div className="student-profile-empty">No transactions found.</div>
      ) : (
        <div className="my-transaction-items">
          <table className="student-profile-transactions-table">
            <thead>
              <tr>
                <th>College</th>
                <th>Payment Status</th>
                <th>Paid Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn._id}>
                  <td>{txn.college?.name || "N/A"}</td>
                  <td>
                    <span
                      className={`student-profile-payment-status ${txn.paymentStatus}`}
                    >
                      {txn.paymentStatus}
                    </span>
                  </td>
                  <td>₹{txn.paidAmount || 0}</td>
                  <td>
                    {new Date(txn.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentProfile;
