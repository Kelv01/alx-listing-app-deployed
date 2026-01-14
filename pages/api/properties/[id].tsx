// import { useRouter } from "next/router";
// import React, { useEffect, useState } from "react";

// export default function PropertyDetailPage() {
//   const router = useRouter();
//   const { id } = router.query;

//   const [property, setProperty] = useState(null);
//   const [loading, setLoading] = useState(true);

//   return (
//     <div>
//       <p>Loading: {loading ? "yes" : "no"}</p>
//     </div>
//   );
// }

import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  if (!id || Array.isArray(id)) {
    return res.status(400).json({ message: "Invalid property id" });
  }

  res.status(200).json({
    id,
    title: "Sample Property",
    price: 150,
  });
}
