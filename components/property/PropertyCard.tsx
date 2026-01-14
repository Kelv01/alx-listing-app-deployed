import Image from "next/image";
type Property = {
  id: string;
  title: string;
  price: number;
  image: string;
  location: string;
};

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="border p-4 rounded">
      <Image src={property.image} alt={property.title} />
      <h3 className="text-lg font-semibold">{property.title}</h3>
      <p>{property.location}</p>
      <p className="font-bold">${property.price}</p>
    </div>
  );
}
