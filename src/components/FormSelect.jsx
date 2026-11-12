function FormSelect({ id, label, name, defaultValue, options }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <select name={name} id={id} defaultValue={defaultValue}>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </>
  );
}

export default FormSelect;
