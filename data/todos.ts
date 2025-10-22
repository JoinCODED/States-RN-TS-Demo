type Todo = {
    id: number;
    title: string;
    completed: boolean;
};

const todos: Todo[] = [
    { id: 1, title: "Learn React Native", completed: false },
    { id: 2, title: "Build a todo app", completed: false },
    { id: 3, title: "Master useState hook", completed: true },
    { id: 4, title: "Create components", completed: true },
    { id: 5, title: "Style with flexbox", completed: false },
    { id: 6, title: "Deploy to app store", completed: false },
];

export type { Todo };
export default todos;   