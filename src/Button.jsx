import React from 'react'

const Button = (props) => {
  return (
    <div>
      <button>нажми меня</button> <br></br>
        <button>{props.text}</button>
    </div>
  )
}

export default Button