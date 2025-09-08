import { setFilter } from '../reducers/filterReducer'
import { useDispatch } from 'react-redux'

const Filter = () => {
  const dispatch = useDispatch()

  const handleChange = (event) => {
    dispatch(setFilter(event.target.value))
  }

  return (
    <div>
      <label>
        Filter:
        <input type="text" onChange={handleChange} />
      </label>
    </div>
  )
}

export default Filter