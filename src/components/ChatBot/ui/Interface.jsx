import { useState, useRef, useEffect } from "react";
import { Send, Plus, Loader2, Sparkles, Trash2 } from "lucide-react";
import { PixelButton } from "./button";
import { useConversations, useConversation, useChatStream, useCreateConversation, useDeleteConversation } from "../hooks/use-chat";
import { format } from "date-fns";
import { css, cx, keyframes } from "@emotion/css";
const wrapperStyle = css`
  display: flex;
  height: 100%;
  background-color: #fafafa;
`;
const sidebarStyle = css`
  width: 64px;
  border-right: 2px solid black;
  background-color: #f9fafb;
  display: flex;
  flex-direction: column;

  @media (min-width: 768px) {
    width: 256px;
  }
`;
const sidebarHeaderStyle = css`
  padding: 8px;
  border-bottom: 2px solid black;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #E6D1FF;

  @media (min-width: 768px) {
    padding: 16px;
    justify-content: space-between;
  }
`;
const sidebarLabelStyle = css`
  display: none;
  font-family: var(--font-retro);
  font-size: 0.75rem;
  text-transform: uppercase;

  @media (min-width: 768px) {
    display: block;
  }
`;
const chatListStyle = css`
  flex: 1;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
const chatItemBase = css`
  padding: 8px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;

  &:hover {
    transform: translateX(4px);
    background-color: rgba(0, 0, 0, 0.05);
  }

  &:hover .delete-btn {
    opacity: 1;
  }

  @media (min-width: 768px) {
    padding: 8px 12px;
  }
`;
const chatItemActive = css`
  background-color: white;
  border-color: black;
  box-shadow: 2px 2px 0px 0px rgba(0, 0, 0, 1);
`;
const chatItemRowStyle = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const chatTitleBase = css`
  font-family: var(--font-pixel);
  font-size: 1.125rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;

  @media (min-width: 768px) {
    width: auto;
  }
`;
const chatTitleActiveStyle = css`
  color: black;
  font-weight: bold;
`;
const chatTitleInactiveStyle = css`
  color: #6b7280;
  font-weight: normal;
`;
const mobileLabelStyle = css`
  @media (min-width: 768px) {
    display: none;
  }
`;
const desktopLabelStyle = css`
  display: none;
  @media (min-width: 768px) {
    display: inline;
  }
`;
const deleteBtnStyle = css`
  display: none;
  opacity: 0;
  padding: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: opacity 0.15s;

  &:hover {
    color: #ef4444;
  }

  @media (min-width: 768px) {
    display: block;
  }
`;
const chatDateStyle = css`
  display: none;
  font-size: 0.75rem;
  color: #9ca3af;
  font-family: var(--font-pixel);

  @media (min-width: 768px) {
    display: block;
  }
`;
const emptyChatsStyle = css`
  text-align: center;
  padding: 16px;
  color: #9ca3af;
  font-family: var(--font-pixel);
  font-size: 0.875rem;
`;
const mainAreaStyle = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: white;
  position: relative;
`;
const emptyStateStyle = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #9ca3af;
  gap: 16px;
`;
const emptyTextStyle = css`
  font-family: var(--font-pixel);
  font-size: 1.25rem;
`;
const messageListStyle = css`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  scroll-behavior: smooth;
`;
const messageRowBase = css`
  display: flex;
  gap: 12px;
  max-width: 90%;
`;
const messageRowUser = css`
  margin-left: auto;
  flex-direction: row-reverse;
`;
const avatarBase = css`
  width: 32px;
  height: 32px;
  border: 2px solid black;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 2px 2px 0px 0px rgba(0, 0, 0, 0.2);

  @media (min-width: 768px) {
    width: 40px;
    height: 40px;
  }
`;
const avatarUser = css`
  background-color: #D1E8FF;
`;
const avatarAi = css`
  background-color: #FFD1DC;
`;
const avatarLabelStyle = css`
  font-family: var(--font-pixel);
  font-size: 1.125rem;
`;
const bubbleBase = css`
  position: relative;
  padding: 12px;
  border: 2px solid black;
  box-shadow: 4px 4px 0px 0px rgba(0, 0, 0, 0.1);

  @media (min-width: 768px) {
    padding: 16px;
  }
`;
const bubbleUser = css`
  background-color: #D1E8FF;
`;
const bubbleAi = css`
  background-color: white;
`;
const bubbleTextStyle = css`
  font-family: var(--font-pixel);
  font-size: 1.125rem;
  white-space: pre-wrap;
  line-height: 1.625;

  @media (min-width: 768px) {
    font-size: 1.25rem;
  }
`;
const pulseAnim = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;
const cursorStyle = css`
  display: inline-block;
  width: 8px;
  height: 20px;
  background-color: black;
  margin-left: 4px;
  vertical-align: middle;
  animation: ${pulseAnim} 1s ease-in-out infinite;
`;
const inputAreaStyle = css`
  padding: 16px;
  border-top: 2px solid black;
  background-color: #f9fafb;
`;
const inputFormStyle = css`
  display: flex;
  gap: 12px;
`;
const inputWrapperStyle = css`
  flex: 1;
  position: relative;
`;
const inputStyle = css`
  width: 100%;
  height: 48px;
  padding: 0 16px;
  font-family: var(--font-pixel);
  font-size: 1.25rem;
  border: 2px solid black;
  outline: none;
  background-color: white;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.06);

  &:focus {
    box-shadow: 0 0 0 2px #FFD1DC;
  }
`;
const spinnerWrapperStyle = css`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
`;
const spinAnim = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;
const spinnerStyle = css`
  width: 20px;
  height: 20px;
  color: #9ca3af;
  animation: ${spinAnim} 1s linear infinite;
`;
function ChatInterface() {
  const [activeId, setActiveId] = useState(null);
  const [input, setInput] = useState("");
  const { data: conversations, isLoading: isLoadingConvos } = useConversations();
  const { data: conversation } = useConversation(activeId);
  const createConversation = useCreateConversation();
  const deleteConversation = useDeleteConversation();
  const { sendMessage, isStreaming, streamedContent } = useChatStream(activeId || 0);
  const scrollRef = useRef(null);
  useEffect(() => {
    if (!activeId && conversations && conversations.length > 0) {
      setActiveId(conversations[0].id);
    }
  }, [conversations, activeId]);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversation?.messages, streamedContent, isStreaming]);
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !activeId) return;
    const content = input;
    setInput("");
    await sendMessage(content);
  };
  const handleNewChat = () => {
    createConversation.mutate("New Chat", {
      onSuccess: (newConvo) => setActiveId(newConvo.id)
    });
  };
  const handleDelete = (e, id) => {
    e.stopPropagation();
    deleteConversation.mutate(id);
    if (activeId === id) setActiveId(null);
  };
  const messages = conversation?.messages || [];
  return <div className={wrapperStyle}>
      <div className={sidebarStyle}>
        <div className={sidebarHeaderStyle}>
          <span className={sidebarLabelStyle}>Chats</span>
          <PixelButton
    size="sm"
    variant="ghost"
    onClick={handleNewChat}
    disabled={createConversation.isPending}
    data-testid="button-new-chat"
  >
            <Plus size={20} />
          </PixelButton>
        </div>

        <div className={chatListStyle}>
          {conversations?.map((chat) => <div
    key={chat.id}
    className={cx(chatItemBase, activeId === chat.id && chatItemActive)}
    onClick={() => setActiveId(chat.id)}
    data-testid={`chat-item-${chat.id}`}
  >
              <div className={chatItemRowStyle}>
                <p className={cx(chatTitleBase, activeId === chat.id ? chatTitleActiveStyle : chatTitleInactiveStyle)}>
                  <span className={mobileLabelStyle}>#{chat.id}</span>
                  <span className={desktopLabelStyle}>{chat.title || `Chat #${chat.id}`}</span>
                </p>
                <button
    className={cx(deleteBtnStyle, "delete-btn")}
    onClick={(e) => handleDelete(e, chat.id)}
    data-testid={`button-delete-chat-${chat.id}`}
  >
                  <Trash2 size={16} />
                </button>
              </div>
              <p className={chatDateStyle}>
                {format(new Date(chat.createdAt), "MMM d, h:mm a")}
              </p>
            </div>)}

          {conversations?.length === 0 && <div className={emptyChatsStyle}>
              No chats yet.<br />Start one!
            </div>}
        </div>
      </div>

      <div className={mainAreaStyle}>
        {!activeId ? <div className={emptyStateStyle}>
            <Sparkles size={64} color="#FFD1DC" />
            <p className={emptyTextStyle} data-testid="text-select-chat">Select a chat to begin</p>
          </div> : <>
            <div className={messageListStyle} ref={scrollRef}>
              {messages.map((msg, idx) => <div
    key={msg.id || idx}
    className={cx(messageRowBase, msg.role === "user" && messageRowUser)}
  >
                  <div className={cx(avatarBase, msg.role === "user" ? avatarUser : avatarAi)}>
                    <span className={avatarLabelStyle}>{msg.role === "user" ? "U" : "AI"}</span>
                  </div>
                  <div className={cx(bubbleBase, msg.role === "user" ? bubbleUser : bubbleAi)}>
                    <p className={bubbleTextStyle} data-testid={`text-message-${msg.id || idx}`}>
                      {msg.content}
                    </p>
                  </div>
                </div>)}

              {isStreaming && <div className={messageRowBase}>
                  <div className={cx(avatarBase, avatarAi)}>
                    <span className={avatarLabelStyle}>AI</span>
                  </div>
                  <div className={cx(bubbleBase, bubbleAi)}>
                    <p className={bubbleTextStyle}>
                      {streamedContent}
                      <span className={cursorStyle} />
                    </p>
                  </div>
                </div>}
            </div>

            <div className={inputAreaStyle}>
              <form className={inputFormStyle} onSubmit={handleSend}>
                <div className={inputWrapperStyle}>
                  <input
    type="text"
    value={input}
    onChange={(e) => setInput(e.target.value)}
    placeholder="Type a message..."
    disabled={isStreaming}
    className={inputStyle}
    data-testid="input-message"
  />
                  {isStreaming && <div className={spinnerWrapperStyle}>
                      <Loader2 className={spinnerStyle} />
                    </div>}
                </div>
                <PixelButton
    type="submit"
    size="icon"
    style={{ width: 48, height: 48 }}
    disabled={!input.trim() || isStreaming}
    data-testid="button-send"
  >
                  <Send size={20} />
                </PixelButton>
              </form>
            </div>
          </>}
      </div>
    </div>;
}
export {
  ChatInterface
};
