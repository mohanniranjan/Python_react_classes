import React from 'react'

export default function PropsDrilling() {
  return (
    <>
    <h1>GrandParent</h1>
    <Parent name={"message from garandparent"}/>
    </>
  )
}

export function Parent({name}) {
  return (
    <>
    <h1>parent</h1>
    <Child name={name}/></>
  )
}



export function Child({name}) {
  return (
    <h1>Child : {name}</h1>
  )
}

