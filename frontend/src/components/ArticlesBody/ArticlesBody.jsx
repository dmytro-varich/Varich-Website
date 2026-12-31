import './ArticlesBody.css';
import LabelTags from '../LabelTags/LabelTags';

function ArticlesBody({ articles }) {
    return (
        <div className="articles-body">
            {articles.map((article, index) => (
                <article key={article.source ?? `${article.title}-${index}`} className="article">
                    <div className="article-heading">
                        <h3 className="article-title">
                            <a className="article-link" href={article.source} target="_blank" rel="noreferrer">
                                <span>{article.title}, {article.year}</span>
                                <svg className="article-link-icon" viewBox="0 0 16 16" aria-hidden="true">
                                    <path d="M9 2h5v5M14 2 7 9" />
                                    <path d="M12 9v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4" />
                                </svg>
                            </a>
                        </h3>
                    </div>
                    <LabelTags label={article.type} color={article.tagColor} variant="solid" />
                    <hr className="article-separator" />
                </article>
            ))}
        </div>
    );
}

export default ArticlesBody;
