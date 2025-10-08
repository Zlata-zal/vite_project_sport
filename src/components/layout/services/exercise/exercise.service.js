import { $axios } from "../../../../api";
import Cookies from "js-cookie";
import { TOKEN } from "../../../../app.constants";

export const EXERCISES = '/exercises'

class ExerciseService {
    async getAll(){
        return $axios.get(EXERCISES)      
    }
    async create(body){
        return $axios.post(EXERCISES, body)      
    }
    async update(id,body){
        return $axios.put(`${EXERCISES}/${id}`, body)      
    }
    async delete(id,body){
        return $axios.delete(`${EXERCISES}/${id}`, body)      
    }


}
export default new ExerciseService()