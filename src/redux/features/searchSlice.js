import { createSlice, current } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    query: "",
    activeTab: "photos",
    results: [],
    loading: false,
    error: null,
    currentPage: 1,
    totalPages:1,
  },
  reducers: {
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    setTotalPages(state, action) {
      state.totalPages = action.payload;
    },
    setQuery(state, action) {
      state.query = action.payload;
      state.currentPage = 1;
    },
    setActiveTab(state, action) {
      state.activeTab = action.payload;
      state.error = null;
    },
    setResult(state, action) {
      state.results = action.payload;
      state.loading = false;
    },
    setLoading(state) {
      state.loading = true;
      state.error = null;
    },
    setError(state, action) {
      state.error = action.payload || null
      state.loading = false;
    },
    clearResults(state) {
      state.results = [];
    },
  },
});

export const { setQuery,setCurrentPage,setTotalPages, setActiveTab, setResult, setLoading, setError, clearResults } =
  searchSlice.actions;
export default searchSlice.reducer;
