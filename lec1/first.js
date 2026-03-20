const react={
    createElement: function(tag,styles,text){
        const element=document.createElement(tag);
        element.innerText=text;
       for(let key in styles){
         element.style[key]=styles[key];
        }
        return element;

    }
}
const header1=react.createElement('h1',{color:"Red",fontSize:"25px",backgroundColor:"Yellow"},'Hello Aman Rajput');
const header2=react.createElement('h2',{color:"Yellow",fontSize:"20px",backgroundColor:"Blue"},'Kaise ho');

const root=document.getElementById('root');
root.append(header1);
root.append(header2);