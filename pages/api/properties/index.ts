import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  res.status(200).json([
    { id: "1", title: "Test Property", price: 100 },
    { id: "2", title: "Another Property", price: 200 },
  ]);
}
