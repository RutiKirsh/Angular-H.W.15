import task_service from "../services/task_service.js";

const gettask = (req, res) => {
    const task = task_service.getNexttask();
    if(!task){
        return res.status(204).send();
    }
    res.json(task);
};

export default { gettask };