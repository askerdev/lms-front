import { useStoreon } from "storeon/react";
import { Fragment, useEffect, useRef } from "react";
import {
  Author,
  ChatMessage,
  ChatMessagesContainer,
  ChatMessagesList,
} from "./styled.ts";
import { ChatEvents, ChatState } from "@/store/chats.ts";
import useAuth from "@/api/queries/auth/useAuth.ts";
import InfinitePaginationFetcher from "@/components/InfinitePaginationFetcher";
import useGetInfiniteChats from "@/api/queries/chats/useGetInfiniteChats.ts";
import ChatItemSkeleton from "@/components/Chat/ChatItemSkeleton.tsx";
import {
  ICuratorProfileRes,
  IStudentProfileRes,
} from "@/types/response.api.ts";

const ChatMessages = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { data: profile, isLoading } = useAuth<
    IStudentProfileRes & ICuratorProfileRes
  >();
  const { chats } = useStoreon<ChatState, ChatEvents>("chats");
  const {
    data: messages,
    isPending,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetInfiniteChats(chats.room, chats.chats?.[chats?.room]?.length);

  useEffect(() => {
    if (containerRef?.current) {
      containerRef.current.scrollTo(0, containerRef.current.scrollHeight);
    }
  }, [chats?.chats?.[chats?.room]?.length]);

  return (
    <ChatMessagesContainer ref={containerRef}>
      <InfinitePaginationFetcher fetcher={fetchNextPage} />
      <ChatMessagesList>
        {(isPending || isFetchingNextPage) &&
          Array(20)
            .fill(0)
            .map((_, index) => (
              <ChatItemSkeleton
                // eslint-disable-next-line react/no-array-index-key
                key={`chat-item-skeleton-${index}`}
                isRight={Boolean(index % 2)}
              />
            ))}
        {messages?.map((message, index, arr) => {
          const isSelf = message.role === profile?.role;
          const isShowName =
            !isSelf &&
            (arr[index + 1]?.role === profile?.role || !arr[index + 1]);

          const authorName = profile?.student?.id
            ? chats.rooms[chats.room]?.curator?.user?.name
            : chats.rooms[chats.room]?.student?.user?.name;

          return (
            <Fragment key={message.id}>
              <ChatMessage $self={isSelf}>{message.message}</ChatMessage>
              {isShowName && <Author>{authorName}</Author>}
            </Fragment>
          );
        })}
        {!isLoading &&
          chats.chats[chats.room]?.map((item) => (
            <ChatMessage key={item.id} $self={item.role === profile?.role}>
              {item.message}
            </ChatMessage>
          ))}
      </ChatMessagesList>
    </ChatMessagesContainer>
  );
};

export default ChatMessages;
