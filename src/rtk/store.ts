import { configureStore, combineReducers } from '@reduxjs/toolkit'
import localForage from 'localforage'
import themeReducer from './themeReducer'
import CalendarReducer from './calendarReducer'
import TemplateReducer from './templatesReducer'
import { persistStore, persistReducer } from 'redux-persist'

const persistConfig = {
  key: 'root',
  storage: localForage,
  whitelist: ['calendar', 'templates'],
  blacklist: ['theme'],
}

const rootReducer = combineReducers({
  theme: themeReducer,
  calendar: CalendarReducer,
  templates: TemplateReducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Игнорируем экшены persist, чтобы не было ошибок в консоли
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})
export const persistor = persistStore(store)
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
