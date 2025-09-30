
import { Link, useNavigate } from 'react-router-dom'

function Upper() {
  const navigate = useNavigate()
  const moveto = () => {
   navigate('/create')
  }
    
  
  return (
    <>
    <div className='border w-full  mb-7'> 
        <div className='bg-[#003580] p-5 text-2xl text-white font-bold flex justify-between'>
            <div> welcome</div>
            {/* <div>
              <button onClick={moveto}
            className='bg-blue-700 p-2 rounded-md'> create</button>
            </div> */}
        </div>
    </div>
    </>
  )
}

export default Upper