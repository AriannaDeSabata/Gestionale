import React, { useEffect, useState } from 'react'

export default function PupopComponent({msg}) {
    const [visible, setVisible] = useState(false)
    useEffect(()=>{
        setVisible(true)
    })



  return (
    <div className={`pupop ${visible ? 'show' : ''}`}>
      {msg}
    </div>
  )
}
