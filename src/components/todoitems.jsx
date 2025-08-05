import Todoitem from "./todoitem";
import styles from "./todoitems.module.css";
const Todoitems = ({ todoitems, onDeleteClick }) => {
  return (
    <div className={styles.todoitem}>
      {todoitems.map((item) => (
        <Todoitem
          key={item.name}
          tododate={item.duedate}
          todoname={item.name}
          onDeleteClick={onDeleteClick}
        ></Todoitem>
      ))}
    </div>
  );
};
export default Todoitems;
