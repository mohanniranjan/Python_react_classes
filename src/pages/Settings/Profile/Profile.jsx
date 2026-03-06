import React from 'react'
import { useParams } from "react-router-dom";
function profile() {
    console.log(useParams())
    let {id}=useParams()
  return (
    <h1>profile :  {id}</h1>
  )
}

export default profile