import React from 'react'

const Car = (props) => {
  return (
    <div>
        <h2>brand: {props.brand} </h2>
        <h3>year: {props.year}</h3>
    </div>
  )
}

export default Car