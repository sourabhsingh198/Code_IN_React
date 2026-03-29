import React from "react";
import ReactDOM from "react-dom/client"


const heading = React.createElement(
  "h1",
  {
    id: "title",
  },
  "Heading 1",
);

const heading2 = React.createElement("h2", { id: "title" }, "heading 2");

const container = React.createElement("div", { id: "container" }, [
  heading,
  heading2,
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

// passing a react element into root
root.render(container);















{
  /* <script>
        
        //we are putting heading  in div tag using javascript in script

        const heading = document.createElement("h1");
        heading.innerHTML="Namaste react from javascript";
        
        const root = document.getElementById("root");
        root.appendChild(heading);
        
</script> */
}