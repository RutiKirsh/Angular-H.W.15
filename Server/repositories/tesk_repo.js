import tasks from '../data/tasks.js';
class taskRepo {
    getAll() {
        return tasks;
    }

    getNexttask() {
        return tasks[0] ?? null;
    }

    deleteFirst() {
        console.log(tasks, Array.isArray(tasks));
        return tasks.shift();
    }

    isEmpty() {
        return tasks.length === 0;
    }
}

export default new taskRepo();