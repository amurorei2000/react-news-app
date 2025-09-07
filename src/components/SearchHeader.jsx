import { useState } from "react";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import styles from "./SearchHeader.module.css";
import { useDispatch } from "react-redux";
import { inputSearchActions } from "../store/store";

const convertDateToString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const SearchHeader = () => {
  const [keyword, setKeyword] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const dispatch = useDispatch();

  const submitHandler = (event) => {
    event.preventDefault();
    console.log("submit!");

    const dateString = convertDateToString(startDate);
    console.log("dateString", dateString);

    dispatch(
      inputSearchActions.enteredSearch({
        dateFrom: dateString,
        keyword: keyword,
      })
    );
  };

  const inputTextHandler = (event) => {
    setKeyword(event.target.value);
  };

  return (
    <div className={styles.Header}>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="search"
          value={keyword}
          onChange={inputTextHandler}
        />
      </form>
      <DatePicker
        selected={startDate}
        onChange={(date) => setStartDate(date)}
        onKeyDown={(e) => e.stopPropagation()}
      />
    </div>
  );
};

export default SearchHeader;

