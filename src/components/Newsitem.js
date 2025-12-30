import React from 'react'

const Newsitem = (props) => {
  return (
      <div onClick={ ()=>window.open(props.url,"_blank")} style={{
          border: '1px solid gray',
          padding: '10px',
          cursor:'pointer'
      }}>
          <img src={props.image || `https://seotoolspark.com/placeholder/300x180/d5d5d5/584959`} alt='News'
              style={{ width: '100%', height: '180px', objectFit: 'cover' }}
            
          />
          <h4>{props.title}</h4>
          <p>{props.description || 'No description for this news'}</p>
    </div>
  )
}

export default Newsitem