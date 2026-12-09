import React from 'react'

const Images = ({ className, imgSrc, alt = "", loading = "lazy" }) => {
  return (
    <img className={`${className}`} src={imgSrc} alt={alt} loading={loading} />
  )
}

export default Images
