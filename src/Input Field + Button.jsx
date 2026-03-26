<input
  type="text"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  placeholder="Enter a task"
/>

<button onClick={addTask}>Add</button>