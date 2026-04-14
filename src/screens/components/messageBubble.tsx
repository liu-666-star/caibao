import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
// TouchableOpacity
import Icon from 'react-native-vector-icons/Ionicons';
interface Message {
  id: string;
  text: string;
  isUser: boolean; // true = 用户消息, false = AI消息
  time?: string;
  isLoading?: boolean; // AI思考中显示加载动画
}
interface MessageBubbleProps {
  message: Message;
}
const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const { text, isUser, time, isLoading } = message;
  return (
    <View style={[styles.messageRow, isUser ? styles.userRow : styles.aiRow]}>
      {/* AIh回答 */}
      {!isUser && (
        <View style={styles.avatar}>
          <Icon name="sparkles" size={24} color="#fff" />
        </View>
      )}
      <View
        style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble]}
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>思考中</Text>
            <Text style={styles.dot}>...</Text>
          </View>
        ) : (
          <Text
            style={[
              styles.messageText,
              isUser ? styles.userText : styles.aiText,
            ]}
          >
            {text}
          </Text>
        )}
        {/* 时间戳 */}
        {time && (
          <Text
            style={[styles.timeText, isUser ? styles.userTime : styles.aiTime]}
          >
            {time}
          </Text>
        )}
      </View>
      {/* 用户消息右侧留空，保持对称 */}
      {isUser && (
        <View style={styles.placeholder}>
          <Icon name="person" size={40} color="#0066ff" />
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  messageRow: {
    flexDirection: 'row',
    marginVertical: 8,
    paddingHorizontal: 12,
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  aiRow: {
    justifyContent: 'flex-start',
  },

  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0066ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    marginTop: 4,
  },

  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18,
  },
  userBubble: {
    backgroundColor: '#0066ff',
    borderBottomRightRadius: 4, // 小尾巴效果
  },
  aiBubble: {
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2, // Android 阴影
  },

  messageText: {
    fontSize: 16,
    lineHeight: 24,
  },
  userText: {
    color: '#ffffff',
  },
  aiText: {
    color: '#333333',
  },

  timeText: {
    fontSize: 11,
    marginTop: 6,
  },
  userTime: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'right',
  },
  aiTime: {
    color: '#999999',
  },

  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingText: {
    color: '#666',
    fontSize: 15,
  },
  dot: {
    color: '#666',
    fontSize: 18,
    marginLeft: 2,
  },

  placeholder: {
    width: 40,
  },
});
export default MessageBubble;
