import { useStoreon } from "storeon/react";
import { useCallback, useEffect } from "react";
import ChatForm from "@/components/Chat/ChatForm.tsx";
import { ChatEvents, ChatState, EChatEvents } from "@/store/chats.ts";
import { socket } from "@/api/soket.ts";
import { IMessage, TRoom } from "@/store/types.ts";
import { ACCESS_TOKEN_KEY } from "@/constants/auth.ts";

const Chat = () => {
  const { dispatch, chats } = useStoreon<ChatState, ChatEvents>("chats");

  const connectionHandler = useCallback((): NodeJS.Timeout | null => {
    if (!socket.connected) {
      const token = localStorage.getItem(ACCESS_TOKEN_KEY);

      if (token) {
        socket.io.opts.extraHeaders = {
          Authorization: `Bearer ${token}`,
        };
        socket.connect();
      }

      return setTimeout(() => connectionHandler(), 1000);
    }

    return null;
  }, []);

  useEffect(() => {
    const timer = connectionHandler();

    return () => {
      socket.disconnect();
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [connectionHandler]);

  useEffect(() => {
    function onMessageEvents({ room, ...payload }: IMessage & { room: TRoom }) {
      dispatch(EChatEvents.addChat, [room.name, payload]);
      dispatch(EChatEvents.addRoom, [room.name, room]);

      if (!chats.openChat || chats.room !== room.name) {
        dispatch(EChatEvents.changeNotifications, [room.name, true]);
      }
    }

    socket.on("message", onMessageEvents);

    return () => {
      socket.off("message", onMessageEvents);
    };
  }, [dispatch, chats?.openChat, chats?.room]);

  if (!chats.openChat) {
    return null;
  }

  return <ChatForm />;
};

export default Chat;
