import React from 'react'

const Phone = (props) => {
  return (
    <div>
        <h2>model: {props.model}</h2>
        <h3>price: {props.price}</h3>
    </div>
  )
}

export default Phone