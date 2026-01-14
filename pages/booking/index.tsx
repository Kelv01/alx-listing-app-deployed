// import axios from "axios";
// import { useState } from "react";

// export default function BookingForm() {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phoneNumber: "",
//     cardNumber: "",
//     expirationDate: "",
//     cvv: "",
//     billingAddress: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   interface FormData {
//     firstName: string;
//     lastName: string;
//     email: string;
//     phoneNumber: string;
//     cardNumber: string;
//     expirationDate: string;
//     cvv: string;
//     billingAddress: string;
//   }

//   interface BookingResponse {
//     id: string;
//     status: string;
//   }

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     try {
//       const response = await axios.post<BookingResponse>("/api/bookings", formData);
//       alert("Booking confirmed!");
//     } catch (error) {
//       setError("Failed to submit booking.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       {/* Form fields for booking details */}
//       <button type="submit" disabled={loading}>
//         {loading ? "Processing..." : "Confirm & Pay"}
//       </button>
//       {error && <p className="text-red-500">{error}</p>}
//     </form>
//   );
// }

import axios from "axios";
import { useState } from "react";

type BookingFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  cardNumber: string;
  expirationDate: string;
  cvv: string;
  billingAddress: string;
};

type BookingResponse = {
  id: string;
  status: string;
};

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    cardNumber: "",
    expirationDate: "",
    cvv: "",
    billingAddress: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await axios.post<BookingResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings`,
        formData
      );

      alert("Booking confirmed!");
    } catch {
      setError("Failed to submit booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields go here */}
      <input
        type="text"
        name="firstName"
        value={formData.firstName}
        onChange={(e) =>
          setFormData({ ...formData, firstName: e.target.value })
        }
      />

      <button type="submit" disabled={loading}>
        {loading ? "Processing..." : "Confirm & Pay"}
      </button>

      {error && <p className="text-red-500">{error}</p>}
    </form>
  );
}
