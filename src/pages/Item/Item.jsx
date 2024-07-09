import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'

const Item = () => {
  const {id} = useParams();

  useEffect(()=>{
    console.log(id)
  },[])
  return (
    <div>Item</div>
  )
}

export default Item