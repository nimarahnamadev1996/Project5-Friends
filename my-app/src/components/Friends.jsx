import React, { useState } from 'react'


import { data } from '../data/data'
import FriendList from './FriendList'


const Friends = () => {

    const [friend,setFriend] = useState(data)

  return (
    <div className="friends-container">
        <h2>I have {friend.length} friends</h2>

        <FriendList friend={friend}/>

         { 
          friend.length>0 ? 
          (<button className="clear-button" onClick={()=>setFriend([])}>Clear All</button>)
           : ''
          }
    </div>
  )
}

export default Friends