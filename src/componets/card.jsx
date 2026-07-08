import { Bookmark } from 'lucide-react'
import React from 'react'

const card = () => {
  return (
    <div className='parent'>
      <div className='card'>
        <div className='top'>
          <img
            src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGARB4PRYKkemGJgn2lUROMMlKLDLTxSgd0SDZ_b_hF-zr5EwsH-I0GcPi&s=10'
            alt=''
          />
          <button>
            save <Bookmark size={12} />
          </button>
        </div>
        <div className='center'>
          <h3>
            Amazon <span>5 days ago</span>
          </h3>
          <h2>Senior UI/UX Designer</h2>
          <div className='tag'>
            <h4>Part Time</h4>
            <h4>Sernior Level</h4>
          </div>
        </div>
        <div className='bottom'>
          <div>
            <h3>$120/hr</h3>
            <p>Lahore,Pakistan</p>
          </div>

          <button>Apply Now</button>
        </div>
      </div>
    </div>
  )
}

export default card
