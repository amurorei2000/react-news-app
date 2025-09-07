import styles from "./ArticleComp.module.css";

const ArticleComp = ({ article }) => {
  return (
    <div className={styles.ArticleBox}>
      <ul>
        <li>Author: {article.author}</li>
        <li>Title: {article.title}</li>
        <li>content : </li>
        <li>{article.content}</li>
        <a href={article.url}>기사 원문으로 이동</a>
        <img src={article.urlToImage} alt="news Image" />
      </ul>
    </div>
  );
};

export default ArticleComp;

