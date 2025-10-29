
const element = React.createElement("h1",{id:"first",className:"coder",style:{color:"white",backgroundColor:"black",fontSize:"30px"}},"Hello Coders");
const element1 = React.createElement("h1",{id:"first",className:"coder",style:{color:"white",backgroundColor:"blue",fontSize:"30px"}},"Kaise ho aap");

const div = React.createElement("div",{},[element,element1]);

const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);
// root.render(element1); //one time me yek hi data render hota hai

root.render(div);
