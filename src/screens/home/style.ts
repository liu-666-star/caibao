import { StyleSheet, Platform } from 'react-native';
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
  handleBox: {
    flexDirection: 'row',
    marginTop: 10,
    marginLeft: 10,
    marginRight: 10,
  },
});
export default styles;
