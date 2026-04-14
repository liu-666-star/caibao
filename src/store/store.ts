import { configureStore } from '@reduxjs/toolkit';
// 因为刚才我们在 userSlice.ts 里是 default 导出的，所以这里不需要加大括号
// 你可以给它随便起个名字，比如叫 userInfoReducer
import userInfoReducer from './userSlice';

export const store = configureStore({
  reducer: {
    // 把引入的 reducer 注册到 store 里面，命名为 userInfo
    userInfo: userInfoReducer,
  },
});

// 这两行是给 TypeScript 提供类型推导用的，以后你在页面里写 useSelector 就有代码提示了
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
