import React, { useEffect, useState } from 'react'
import Newsitem from './Newsitem';
const News = ({ category }) => {
    const [articles, setArticles] = useState([]);
    //UseEffect runs when the categorychanges
    useEffect(() => {
        //Fetch API URL
        fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=de04dbfdf590496f85c337dd442c4e97`)
            .then(res => res.json())
            .then(data => {
                setArticles(data.articles || [])
            });
    }, [category]);
    return (
        <div>
            <p>{category}News</p>
            <div
                style={
                    {
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "15px"
                    }
                }>
                {
                    articles.map((news, index) => (
                        <Newsitem
                            key={index}
                            title={news.title}
                            description={news.description}
                            image={news.urlToImage}
                            url={news.url}
                        />
                    ))
                }
            </div>
        </div>
    );
};

export default News