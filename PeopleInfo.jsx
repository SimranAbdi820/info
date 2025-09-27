import React, { useState } from "react";

const people = [
  {
    name: "Susan Smith",
    title: "Web Developer",
    text:
      "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry.",
    img: "src/assets/2.jpg",
  },
  {
    name: "John Doe",
    title: "Designer",
    text: "John’s testimonial goes here...",
    img: "src/assets/1.jpg",
  },
  {
    name: "Jane Roe",
    title: "Product Manager",
    text: "Jane’s testimonial goes here...",
    img: "src/assets/2.jpg",
  },
  {
    name: "Mark Smith",
    title: "Full Stack",
    text:
      "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry.",
    img: "src/assets/1.jpg",
  },
];

export default function PeopleInfo() {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((old) => (old === 0 ? people.length - 1 : old - 1));
  };

  const next = () => {
    setIndex((old) => (old === people.length - 1 ? 0 : old + 1));
  };

  const person = people[index];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f4f4f4",
      }}
    >
      <div
        style={{
          maxWidth: "400px",
          textAlign: "center",
          backgroundColor: "#fff",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <div>
          <img
            src={person.img}
            alt={person.name}
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              border: "3px solid blue",
              objectFit: "cover",
              backgroundColor: "#fff",
            }}
          />
        </div>
        <h2 style={{ margin: "10px 0 5px" }}>{person.name}</h2>
        <h4 style={{ color: "blue", margin: "0 0 10px" }}>{person.title}</h4>
        <p style={{ fontSize: "14px", lineHeight: "1.4", margin: 0 }}>
          {person.text}
        </p>
        <div style={{ marginTop: "15px" }}>
          <button
            onClick={prev}
            style={{
              color: "blue",
              marginRight: "10px",
              background: "transparent",
              border: "1px solid blue",
              borderRadius: "4px",
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            &lt;
          </button>
          <button
            onClick={next}
            style={{
              color: "blue",
              background: "transparent",
              border: "1px solid blue",
              borderRadius: "4px",
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
