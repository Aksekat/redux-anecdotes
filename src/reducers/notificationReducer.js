import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
  name: 'notification',
  initialState: '',
  reducers: {
    setNotificationMessage: (state, action) => {
      return action.payload
    },
    clearNotificationMessage: () => {
      return ''
    }
  }
})

export const setNotification = (message, duration) => {
  return async (dispatch) => {
    dispatch(setNotificationMessage(message))
    setTimeout(() => {
      dispatch(clearNotificationMessage())
    }, duration * 1000)
  }
}

export const { setNotificationMessage, clearNotificationMessage } = notificationSlice.actions

export default notificationSlice.reducer
