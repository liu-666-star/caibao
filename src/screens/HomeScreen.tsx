import React, { useRef } from 'react';
import { streamBailian } from '../services/bailian';
import {
  StyleSheet,
  Text,
  View,
  Platform,
  FlatList,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useState } from 'react';
import MessageBubble from './components/messageBubble';

const HomeScreen = () => {
  // 1. 明确告诉 TypeScript 这个数组里装的是什么类型的数据
  const [messages, setMessages] = useState<
    { id: string; text: string; isUser: boolean }[]
  >([]);
  const [inputText, setInputValue] = useState('');
  const flatListRef =
    useRef<FlatList<{ id: string; text: string; isUser: boolean }>>(null);
  const handleSend = async () => {
    if (!inputText.trim()) return;
    const userText = inputText;
    setInputValue('');
    // 2. 修复箭头函数的返回值写法
    setMessages(pre => [
      // 去掉了大括号，直接返回数组
      ...pre,
      {
        id: Math.random().toString(),
        text: userText,
        isUser: true,
      },
    ]);
    // 2. 占位：给 AI 先生成一个空白的回复框，等会儿文字就往这里面填
    const aiMessageId = Math.random().toString();
    setMessages(pre => [
      ...pre,
      {
        id: aiMessageId,
        text: '思考中...',
        isUser: false,
      },
    ]);
    // 3. 开始调用百炼接口
    try {
      const stream = streamBailian(userText);
      for await (const chunk of stream) {
        // 4. 拿到每一小段数据，更新到 UI 上
        setMessages(pre =>
          pre.map(item => {
            // 需要用大括号把函数体包起来
            if (item.id === aiMessageId) {
              const newText =
                item.text === '思考中...' ? chunk : item.text + chunk;
              return { ...item, text: newText };
            }
            // 不要忘了！如果不是当前正在更新的 AI 消息，也要把原来的消息返回回去
            return item;
          }),
        );
      }
    } catch (error) {
      // 增加错误打印：把错误信息打印到终端里
      console.error('！！！大模型调用报错啦！！！', error);
      // 4. 报错处理
      setMessages(pre =>
        pre.map(msg =>
          msg.id === aiMessageId
            ? { ...msg, text: '抱歉，网络开小差了，请重试。' }
            : msg,
        ),
      );
    }
  };
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* 顶部导航栏 */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
        // 如果使用了 React Navigation 的 Bottom Tab，需要加上这个偏移量
        // keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.header}>
          <View>
            <Icon name="menu" size={30} color="#333" />
          </View>
          <View>
            <Text style={styles.heaserName}>菜包</Text>
            <Text style={styles.explane}>内容由AI生成</Text>
          </View>
          <View>
            <Icon name="search" size={30} color="#333" />
          </View>
        </View>
        {/* 主体内容 AI问答 */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={({ item }) => <MessageBubble message={item} />}
          keyExtractor={item => item.id}
          style={styles.chatList}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
          contentContainerStyle={styles.chatContent}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>你好！有什么问题可以问我～</Text>
            </View>
          }
        />
        {/* 底部输入框 */}
        <View style={styles.inputContainer}>
          {/* 菜单操作栏 */}
          <View></View>
          <TextInput
            style={styles.keyInput}
            placeholder="问点什么吧～"
            value={inputText}
            onChangeText={text => {
              setInputValue(text);
            }}
          />
          {/* 发送按钮 */}
          {inputText.trim().length > 0 && (
            <TouchableOpacity
              style={styles.sendButton}
              onPress={() => {
                console.log('--- 按钮被点击了，准备发消息 ---');
                handleSend();
              }}
            >
              <Icon name="arrow-up-circle" size={50} color="#007AFF" />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa', // 确保底部也是这个颜色
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  header: {
    padding: 5,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    // 移除绝对定位，让它自然在顶部
  },
  heaserName: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  explane: {
    fontSize: 10,
    color: '#ccc',
  },
  chatContent: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    paddingBottom: 20,
  },
  chatList: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
  },
  inputContainer: {
    backgroundColor: '#f8f9fa',
    // 加上底部的安全距离
    paddingBottom: Platform.OS === 'ios' ? 20 : 25,
  },
  keyInput: {
    margin: 10,
    backgroundColor: '#fff',
    elevation: 3, // Android 阴影
    shadowColor: '#000', // iOS 阴影
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderRadius: 10, // 圆角大一点好看些
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    minHeight: 50,
  },
  sendButton: {
    position: 'absolute',
    right: 10,
    top: 10,
  },
});

export default HomeScreen;
