import React from 'react'

const User = (props) => {
  return (
    <div>
        <h2>name: {props.name}</h2>
        <h3>age: {props.age}</h3>
    </div>
  )
}

export default User