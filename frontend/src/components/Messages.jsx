import { useSelector } from "react-redux";
import useGetMessages from "../hooks/useGetMessages"
import useGetRealTimeMessages from "../hooks/useGetRealTimeMessages";
import Message from "./Message";

const Messages = () => {
  useGetMessages();
  useGetRealTimeMessages();
  const { messages } = useSelector((store) => store.message);
  if (!messages) {
    return (
      <div className="h-90 flex flex-col items-center justify-center p-4 text-center">
        <div className="mb-4">
          <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-8 h-8 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No messages yet
          </h3>
          <p className="text-gray-600">
            Send your first message to start the conversation!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-90 overflow-scroll p-1 mt-1 rounded-lg">
      {messages.map((message) => {
        return <Message key={message?._id} message={message} />;
      })}
    </div>
  );
};

export default Messages;
