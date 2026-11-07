function ToDoProgress({ percentage }) {
  return (
    <div className="progress">
      <div className="track">
        <div className="fill red" style={{ width: percentage + "%" }}></div>
      </div>
      <span className="percent">{percentage}%</span>
    </div>
  );
}

export default ToDoProgress;
