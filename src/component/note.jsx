/* eslint-disable react/display-name */
/* eslint-disable react/prop-types */

import {forwardRef} from "react";

const Note = forwardRef(({content, initialPos,onDelete, ...props}, ref) => {
  return (
    <><div
      ref={ref}
      style={{
        position: "absolute",
        left: `${initialPos?.x}px`,
        top: `${initialPos?.y}px`,
        border: "1px solid black",
        userSelect: "none",
        padding: "10px",
        width: "200px",
        cursor: "move",
        backgroundColor: "lightyellow",
        display:"flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
      {...props}
    >
     <span>📌 {content}</span> 
     <button
        onClick={(e) => {
          e.stopPropagation(); // prevent triggering drag
          onDelete();
        }}
        style={{
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "20px",
          height: "20px",
          cursor: "pointer",
        }}
      >
        X
      </button>
    </div>
    
    
    </>
  );
});

export default Note;
