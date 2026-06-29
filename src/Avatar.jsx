import React from 'react'
import './Avatar.css'

const Avatar = (props) => {
  return (
    <div>
        <img src="https://thumbs.dfs.ivi.ru/storage0/contents/1/6/898e9af96a405da94fc011e2fa56af.jpg/160x245/?q=85&mod=to_webp" alt="Avatar" />
        <img src={props.src} alt="Avatar" />
    </div>
  )
}

export default Avatar