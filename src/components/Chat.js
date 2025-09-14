import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase-config";
import "../styles/Chat.css";
// import firebase from "firebase/compat/app";

export const Chat = (props) => {
  const { room } = props;
  const [newmessage, setnewmessage] = useState("");
  const messagesRef = collection(db, "messages");
  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(newmessage);
    if (newmessage === "") return;
    await addDoc(messagesRef, {
      text: newmessage,
      createdAt: serverTimestamp(),
      user: auth.currentUser.displayName,
      room,
    });
    setnewmessage("");
  };
  return (
    <div className="chat-app">
      <form className="new-message-form">
        <input
          className="new-message-input"
          placeholder="type your message here.."
          onChange={(e) => setnewmessage(e.target.value)}
          value={newmessage}
        />
        <button onSubmit={handleSubmit} type="submit" className="send-button">
          Send
        </button>
      </form>
    </div>
  );
};
