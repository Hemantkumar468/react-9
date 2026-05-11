// ListItem.js
import React from "react";

// Complete this Component
const ListItem = ({ name, link, icon, bgColor }) => {
  return (
    <div
      className="ListItem"
      style={{
        height: 30,
        backgroundColor: bgColor
      }}
    >
      <img src={icon} alt={name} width="20" />
      <a href={link} target="_blank" rel="noreferrer">
        {name}
      </a>
    </div>
  );
};

export default ListItem;