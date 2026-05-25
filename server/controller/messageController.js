import Message from "../models/Message.js";

// SEND (INQUIRY)
export const sendMessage = async (req, res) => {
  try {
    const { name, email, message, eventType } = req.body;

    const newMsg = new Message({
      name,
      email,
      message,
      eventType // optional for event inquiry
    });

    await newMsg.save();

    res.json({ message: "Inquiry sent successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
export const getMessages = async (req, res) => {
  try {
    const data = await Message.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
export const deleteMessage = async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};