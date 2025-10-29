//Create header element

// const header1 = document.createElement("h1");
// header1.innerHTML= "coder army is here";
// header1.style.fontSize = "30px";
// header1.style.backgroundColor = "pink";
// header1.style.color = "blue";

// const header2 = document.createElement("h1");
// header2.innerHTML= "coder army is here";
// header2.style.fontSize = "30px";
// header2.style.backgroundColor = "black";
// header2.style.color = "white";

// const root = document.getElementById('root');
// root.append(header2);
// root.append(header1);


const element = React.createElement("h1",{},"Hello Coders");

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(element);