"use client";
import { useEffect, useState } from "react";
import styles from "../styles/Nieuws.module.css";
import Image from "next/image";
import Loader from "./Loader";

const Nieuws = () => {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
setLoading(true);
    fetch("/api/getrss")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load the RSS feed");
        return response.json();
      })
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  console.log("Items:", items);

  
  if (error) return <p>{error.message}</p>;
  return (
    <div className={styles.container}>
         <div className={styles.header}>Nieuws actueel</div>
      {loading ? (<Loader />) 
      :
      (<div className={styles.items}>
       
        {items?.map((item, index) => (
          <div key={index} className={styles.item}>
            <div className={styles.title}>{item?.title}</div>

            <div className={styles.description}>{item?.description}</div>
            <div className={styles.leesmeer}><a href={item.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "white",  textDecoration: "underline" }}>
             Lees meer
            </a></div>
            <div className={styles.imageContainer}>
              <Image
                src={item?.enclosure.split("?")[0]}
                alt=""
                width={960}
                height={400}
                className={styles.image}
              />
                   <div className={styles.source}>Bron: https://www.voetbalprimeur.nl</div>
            </div>
            
          </div>
        ))}
      </div>)}
    </div>
  );
};

export default Nieuws;
