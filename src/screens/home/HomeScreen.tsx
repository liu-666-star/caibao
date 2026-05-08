import React, { useRef, useState } from 'react';
import { streamBailian } from '../../services/bailian';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { Popupcom } from '../../components/Popup';
import {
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
import MessageBubble from '../components/messageBubble';
import styles from './style';
const HomeScreen = () => {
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
  // 图片解析回答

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
          <View style={styles.handleBox}>
            <Icon name="image" size={30} color="#333" />
          </View>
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
                handleSend();
              }}
            >
              <Icon name="arrow-up-circle" size={50} color="#007AFF" />
            </TouchableOpacity>
          )}
        </View>
        {/* <Popupcom visible={visible} onClose={onClose} title={title} /> */}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default HomeScreen;
