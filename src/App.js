import "./App.css";
import ArticleComp from "./components/ArticleComp";
import SearchHeader from "./components/SearchHeader";
import useRequest from "./hooks/Request";
import { useSelector } from "react-redux";

function App() {
  const dateFrom = useSelector((state) => state.inputSearch.dateFrom);
  const keyword = useSelector((state) => state.inputSearch.keyword);

  const { data, isLoading, error, url } = useRequest({
    dateFrom: dateFrom,
    keyword: keyword,
  });

  console.log("url", url);
  console.log("data", data);

  return (
    <div className="App">
      <SearchHeader />
      {isLoading && <p>검색 중입니다...</p>}
      {error !== null && <p>에러 발생 {error}</p>}
      {data.map((item, idx) => (
        <ArticleComp key={idx} article={item} />
      ))}
    </div>
  );
}

export default App;

