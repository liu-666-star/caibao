import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons'; // 引入图标库
import HomeScreen from '../screens/home/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

// 将图标渲染逻辑提取到组件外部，避免每次渲染都重新创建函数组件
const getTabBarIcon = (
  route: any,
  focused: boolean,
  color: string,
  size: number,
) => {
  let iconName = '';

  if (route.name === 'Home') {
    iconName = focused ? 'home' : 'home-outline';
  } else if (route.name === 'Profile') {
    iconName = focused ? 'person' : 'person-outline';
  }

  return <Icon name={iconName} size={size} color={color} />;
};

const AppNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // 直接调用外部提取好的函数，而不是在这里定义一个组件函数
        tabBarIcon: ({ focused, color, size }) =>
          getTabBarIcon(route, focused, color, size),
        tabBarActiveTintColor: 'tomato', // 选中时的颜色
        tabBarInactiveTintColor: 'gray', // 未选中时的颜色
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false, title: '首页' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ headerShown: false, title: '我的' }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;
