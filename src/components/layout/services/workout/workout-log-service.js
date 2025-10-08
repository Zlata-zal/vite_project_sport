import { $axios } from "../../../../api";
import { WORKOUTS } from '../workout/workout.service'

const LOG = `${WORKOUTS}/log`

class WorkoutLogService {

  getAuthHeaders() {
  const token = localStorage.getItem('token')
  if (!token) {
    console.warn('Token is missing! User is not logged in')
    return {}
  }
  return { Authorization: `Bearer ${token}` }
}

  async getById(id) {
  const headers = this.getAuthHeaders()
  console.log('GET request headers:', headers)
  return $axios.get(`${LOG}/${id}`, { headers })
}

  async create(workoutId) {
    return $axios.post(`${LOG}/${workoutId}`, null, { headers: this.getAuthHeaders() })
  }

  async complete(id) {
    return $axios.patch(`${LOG}/complete/${id}`, null, { headers: this.getAuthHeaders() })
  }
}

export default new WorkoutLogService()
