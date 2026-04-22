// ✅ IMPORTANT (video fix)
export const config = {
  api: {
    bodyParser: {
      sizeLimit: "10mb",
    },
  },
};

let messages = [];

export default function handler(req, res) {
  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json(messages);
  }

  if (req.method === "POST") {
    const { sender_id, receiver_id, message, file, fileType } = req.body;

    const newMessage = {
      id: Date.now(),
      sender_id,
      receiver_id,
      message,
      file,
      fileType,
    };

    messages.push(newMessage);

    return res.status(200).json([newMessage]);
  }

  return res.status(405).json({ error: "Method not allowed" });
}


