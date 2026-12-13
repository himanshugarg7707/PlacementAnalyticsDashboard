import { TOP_COMPANY_QUESTIONS, UNIQUE_QUESTION_CATEGORIES } from '../../data/topCompanyQuestions';

export default function PreparationProgress({ progress, checklist, onSaveChecklist, onOpenQuestions }) {
  const attempted = TOP_COMPANY_QUESTIONS.filter((question) => progress[question.id]).length;
  const revised = TOP_COMPANY_QUESTIONS.filter((question) => progress[question.id] === 'Revised').length;

  function addTask(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const title = new FormData(form).get('task').trim();
    if (!title) return;
    onSaveChecklist([...checklist, { id: crypto.randomUUID(), title, done: false }]);
    form.reset();
  }

  return (
    <section className="student-card" id="student-preparation">
      <h3>Preparation progress</h3>
      <p>{attempted} of {TOP_COMPANY_QUESTIONS.length} questions attempted · {revised} revised</p>
      <button type="button" onClick={() => onOpenQuestions('All')}>Open question bank</button>
      <ul className="student-list">
        {UNIQUE_QUESTION_CATEGORIES.map((category) => {
          const questions = TOP_COMPANY_QUESTIONS.filter((question) => question.category === category);
          const completed = questions.filter((question) => progress[question.id]).length;
          return (
            <li key={category}>
              <strong>{category}</strong>
              <p>{completed} / {questions.length} attempted</p>
              <progress value={completed} max={questions.length} aria-label={`${category} progress`} />
            </li>
          );
        })}
      </ul>
      <h4>Study checklist</h4>
      <form className="student-form" onSubmit={addTask}>
        <label>New study task<input name="task" maxLength={140} required /></label>
        <button type="submit">Add task</button>
      </form>
      <ul className="student-list">
        {checklist.map((task) => (
          <li key={task.id} className="student-task">
            <label><input type="checkbox" checked={task.done} onChange={(event) => {
              const done = event.target.checked;
              onSaveChecklist(checklist.map((item) => item.id === task.id ? { ...item, done } : item));
            }} /> {task.title}</label>
            <button type="button" aria-label={`Remove task: ${task.title}`} onClick={() => onSaveChecklist(checklist.filter((item) => item.id !== task.id))}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
