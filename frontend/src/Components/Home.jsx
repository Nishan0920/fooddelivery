import React, { useEffect, useState } from "react";

import Carousel from "../pages/Carousel";
import Navbar from "./Navbar";
import Footer from "./Footer";

import Card from "../Pages/Card";

const Home = () => {
  const [cat, setCat] = useState([]);
  const [item, setItem] = useState([]);
  const loadData = async () => {
    try {
      let response = await fetch("http://localhost:5000/api/fooddata", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      response = await response.json();
      console.log(response[1]);
      setItem(response[0]);
      setCat(response[1]);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div>
        <Carousel />
      </div>
      <div className="fs-1" style={{ color: "red" }}>
        {cat.length > 0
          ? cat.map((data) => {
              return (
                <div key={data._id} className="row mb-3">
                  <div className="fs-3 m-3">{data.category}</div>
                  <hr />
                  {item.length > 0 ? (
                    item
                      .filter((ite) => ite.category === data.category)
                      .map((filteritem) => {
                        return (
                          <div
                            key={filteritem._id}
                            className="col-12 col-md-6 col-lg-4 col-xl-3"
                          >
                            <Card foodItem={filteritem}
                                  price = {filteritem.price} />
                          </div>
                        );
                      })
                  ) : (
                    <div key="no-data">No such data</div>
                  )}
                </div>
              );
            })
          : null}
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};
export default Home;
