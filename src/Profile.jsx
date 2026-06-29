import React from 'react'

const Profile = (props) => {
  return (
    <div>
        <h2>name: Nargiza</h2>
        <h3>age: 20</h3>
        <h2>name: {props.name}</h2>
        <h3>age: {props.age}</h3>
    </div>
  )
}

export default Profile