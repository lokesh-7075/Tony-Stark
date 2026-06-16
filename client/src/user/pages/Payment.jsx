import Navbar from "../../components/Navbar";

const Payment = () => {
  return (
    <>
      <Navbar />
      <div className="card">
        <h2>Payment</h2>
        <p>Amount: ₹XXXX</p>
        <button onClick={() => (window.location.href = "/success")}>
          Pay Now
        </button>
      </div>
    </>
  );
};

export default Payment;
