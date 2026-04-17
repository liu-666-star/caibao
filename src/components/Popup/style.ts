import { StyleSheet, Dimensions } from 'react-native';
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000',
  },
  backdropTouch: { flex: 1 },
  popup: {
    position: 'absolute',
  },
  centerPosition: {
    top: '50%',
    left: '50%',
    transform: [
      { translateX: -screenWidth * 0.44 },
      { translateY: -screenHeight * 0.3 },
    ],
  },
  topPosition: {
    top: 60,
    left: '50%',
    transform: [{ translateX: -screenWidth * 0.45 }],
  },
  bottomPosition: { bottom: 0, left: 0, right: 0 },
  leftPosition: { left: 0, top: 0, bottom: 0 },
  rightPosition: { right: 0, top: 0, bottom: 0 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  closeBtn: { padding: 4 },
  closeText: { fontSize: 22, color: '#999' },
  content: {
    padding: 20,
  },
});
export default styles;
