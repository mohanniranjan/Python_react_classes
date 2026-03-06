import { useState } from "react";
import { child } from "./child.js";
import { useEffect } from "react";
import { use } from "react";

// import './child.css'
// function Child(msgprops) {
//     console.log(msgprops.msg)
//     let {msg}=msgprops
//     console.log("destuctired",msg)
//   return (
//     <h1>Child</h1>
//   )
// }

// export default Child

// function Child({ msg, fn }) {
//   console.log(msg);
//   console.log(fn(2,3));

//   return <h1 style={child}>Child</h1>;
// }

// function Child() {
//   let [items, setItems] = useState([{name:"mohan",age:"25", address:""},{name:"mohan",age:"25", address:""}]);
//   function addProp(){
//     let address="ongole"
//    let age=22
//     setItems({...items,address:address,age:age})
//   }

//   return (
//     <>
//       <h1 style={child}>Child</h1>
//       <p>name : {items.name}  <br /> age : {items.age} <br /> address : {items.address}</p>
//       <button onClick={addProp}>add</button>

//     </>
//   );
// }

function Child() {
  let [count, counter] = useState(0);
  let [dec, setDec] = useState(10);
  let [products,setProducts]=useState([])
  //!case1 without dependency array
    // useEffect(() => {
    //   console.log("useEffect");
    // });

  //!case2 with empty dependency array
  //   useEffect(() => {
  //     console.log("useEffect");
  //   },[]);
  //!case3 with dependency array contains state variable or state functions
//   useEffect(() => {
//     console.log("useEffect");
//   }, [dec]);

useEffect(()=>{
    getData()

},[])

async function getData() {
   let res= await fetch("https://fakestoreapi.com/products")
   let data=await res.json()
   console.log(data)
   setProducts(data)
}

let user=true

  return (
    <>
    {user&&<h1>hai user!</h1>}
    {user?<h1>hai user using terinary</h1>:<h1>please login</h1>}
      <h1>
        Child : {count} ------ {dec}
      </h1>
      <button onClick={() => counter(count++)}>inc</button>
      <button onClick={() => setDec(dec--)}>dec</button>

      {
        products.map((ele)=>{
            return <div><h3 key={ele.id}>{ele.title}</h3><img src={ele.image} alt="" /><hr /></div>

        })
      }
    </>
  );
}

export default Child;
