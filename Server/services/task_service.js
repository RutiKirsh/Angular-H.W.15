import taskRepo from '../repositories/tesk_repo.js';

class taskService{
    getNexttask(){
        if(taskRepo.isEmpty()){
            return null;
        }
        return taskRepo.deleteFirst();
    }

}

export default new taskService();