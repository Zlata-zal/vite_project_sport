import { $axios } from '../../../../api'


const EXERCISES = '/exercises'
const LOG = `${EXERCISES}/log`

class ExerciseLogService {
  async getById(id) {
  const response = await $axios.get(`${LOG}/${id}`)
  console.log('response from API:', response.data) // вот это надо проверить!
  return response.data 
}
  async create(exerciseId) {
    return $axios.post(`${LOG}/${exerciseId}`)
  }

  async updateTime(timeId, body) {
    return $axios.put(`${LOG}/time/${timeId}`, body)
  }

  async complete(id, body) {
    return $axios.patch(`${LOG}/complete/${id}`, body)
  }
}

export default new ExerciseLogService()
