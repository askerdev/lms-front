import { useEffect } from "react";
import { useStoreon } from "storeon/react";
import { socket } from "@/api/soket.ts";

import useAuth from "@/api/queries/auth/useAuth.ts";
import {
  ICuratorProfileRes,
  IStudentProfileRes,
} from "@/types/response.api.ts";
import Button from "@/components/ui/Button";
import { ChatEvents, ChatState, EChatEvents } from "@/store/chats.ts";
import Typography from "@/components/ui/Typography";

interface IChatProps {
  studentId?: string;
  text?: string;
  isTable?: boolean;
}

const ChatCuratorButton = ({ studentId, text, isTable }: IChatProps) => {
  const { dispatch, chats } = useStoreon<ChatState, ChatEvents>("chats");
  const { data: profile, isLoading: isAuthLoading } = useAuth<
    IStudentProfileRes & ICuratorProfileRes
  >();

  const room = [profile?.curator?.id, studentId].sort().join("-");

  const handleOpenChat = () => {
    dispatch(EChatEvents.changeChatState, true);
    dispatch(EChatEvents.changeNotifications, [chats.room, false]);
    dispatch(EChatEvents.setRoom, room);
  };

  useEffect(() => {
    if (!isAuthLoading) {
      const curator = profile?.curator?.id;
      const student = studentId;

      socket.emit("join_room", {
        curator,
        student,
        room,
        socketId: socket.id,
      });
    }
  }, [
    studentId,
    dispatch,
    isAuthLoading,
    profile?.student?.id,
    profile?.curator?.id,
    room,
  ]);

  if (!profile?.id) {
    return null;
  }

  return isTable ? (
    <Button
      $variant="dottedLink"
      disabled={isAuthLoading}
      onClick={handleOpenChat}
    >
      <Typography $variant="text2" $color="gray_100">
        {text}
      </Typography>
    </Button>
  ) : (
    <Button
      as="label"
      $variant="primary"
      disabled={isAuthLoading}
      onClick={handleOpenChat}
    >
      Чат со студентом
    </Button>
  );
};

export default ChatCuratorButton;
