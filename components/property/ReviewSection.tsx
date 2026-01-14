import axios from "axios";
import React, { useEffect, useState } from "react";
// Define props type to avoid implicit 'any'
type ReviewSectionProps = {
  propertyId: string;
};

type Review = {
  id: string;
  comment: string;
};

const ReviewSection: React.FC<ReviewSectionProps> = ({ propertyId }) => {
  // Guard: don't render or fetch if propertyId is missing
  if (!propertyId) {
    return null;
  }

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(
          `/api/properties/${propertyId}/reviews`
        );
        setReviews(response.data);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          console.error(
            "Reviews endpoint not found (404). Check API path and propertyId:",
            propertyId
          );
        } else {
          console.error(error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [propertyId]);

  if (loading) {
    return <p>Loading reviews...</p>;
  }

  return (
    <section>
      {reviews.map((review) => (
        <div key={review.id}>
          <p>{review.comment}</p>
        </div>
      ))}
    </section>
  );
};

export default ReviewSection;
