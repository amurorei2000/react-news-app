import { configureStore, createSlice } from "@reduxjs/toolkit";

const initialSearchState = {
  dateFrom: new Date(),
  keyword: "",
};

const enterSearchSlice = createSlice({
  name: "inputSearch",
  initialState: initialSearchState,
  reducers: {
    enteredSearch(state, action) {
      state.dateFrom = action.payload.dateFrom;
      state.keyword = action.payload.keyword;
    },
  },
});

const store = configureStore({
  reducer: {
    inputSearch: enterSearchSlice.reducer,
  },
});

export const inputSearchActions = enterSearchSlice.actions;

export default store;

