import { useState } from "react";
import Child from "./Child.jsx";



function Parent() {
  let message = "props passing from parent component";
  // function sample(a,b){
  //     console.log("this is smaple function")
  //     console.log("sum:",a+b)
  // }

//   let [count, Counter] = useState();
  
//   let sample = () => {
//     Counter((prev)=>{
//       console.log(prev)
//       return count++
        
//     });
    
//   };


let [items,setItems]=useState([])
let [item,setItem]=useState("")
let [editItem,setEditItem]=useState("")


function editItemFun(id){
    let modifyItems=items.map((ele,index)=>{
        if (id==index){
            return editItem
        }else{
            return ele
        }
    })
    setItems(modifyItems)
    setEditItem("")

}

function deleteItem(id){
     let modifyItems=items.filter((ele,index)=>{

        if(id!=index){
            return ele
        }
     })
     setItems(modifyItems)
}


  return (
    <>
      <h1 style={{ color: "red", background: "yellow" }}>Parent </h1>
      <input type="text" onChange={(e)=>setItem(e.target.value)} value={item}/>
            
      <button onClick={()=>{
        setItems([...items,item])
        setItem("")
      }}>add item</button>
      {
        items.map((ele,index)=>{
            return<div>
                <p key={index}>{ele}</p>
                  <input type="text" onChange={(e)=>setEditItem(e.target.value)} value={editItem}/>
                <button onClick={()=>editItemFun(index)}>edit item</button>
                <button onClick={()=>deleteItem(index)}> delete item</button>
                <hr />
            </div>
        })
      }

      {/* <Child msg={message} fn={sample} /> */}
      <Child></Child>

    </>
  );
}

export default Parent;
