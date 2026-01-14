import React, { useEffect, useState } from "react";
import axios from "axios";

import PropertyCard from "@/components/property/PropertyCard";
import type { Property } from "@/interfaces/index";

const Home = () => {
  //const [activeFilter, setActiveFilter] = useState(false);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [propertyId, setPropertyId] = React.useState<string | null>(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get("/api/properties");
        setProperties(response.data);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  React.useEffect(() => {
    const fetchProperties = async () => {
      // Guard: avoid calling API with undefined/null id
      if (!propertyId) return;

      try {
        const res = await axios.get(`/api/properties/${propertyId}`);
        // ...existing code to handle res...
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          console.error(
            "Property not found (404). Verify endpoint and propertyId:",
            propertyId,
            "URL:",
            err.config?.url
          );
        } else {
          console.error(err);
        }
      }
    };

    fetchProperties();
  }, [propertyId]);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
};

export default Home;
