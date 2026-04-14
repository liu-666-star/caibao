import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserInfoState {
  id: string;
  name: string;
  avatar: string;
  isLoggedIn: boolean;
}

export const userInfoSlice = createSlice({
  name: 'userInfo',
  initialState: {
    id: '',
    name: '',
    avatar: '',
    isLoggedIn: false,
  } as UserInfoState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<UserInfoState>) => {
      state.id = action.payload.id;
      state.name = action.payload.name;
      state.avatar = action.payload.avatar;
      state.isLoggedIn = action.payload.isLoggedIn;
    },
    login: state => {
      state.isLoggedIn = true;
    },
    logout: state => {
      // 退出登录时，最好把用户信息也清空
      state.id = '';
      state.name = '';
      state.avatar = '';
      state.isLoggedIn = false;
    },
  },
});

// 1. 导出所有的 actions，这样在页面里才能 dispatch 它们
export const { setUserInfo, login, logout } = userInfoSlice.actions;

// 2. 默认导出 reducer，这样 store 才能注册它
export default userInfoSlice.reducer;
