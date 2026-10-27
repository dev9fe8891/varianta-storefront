function FormInput({ id, label, type, name, defaultValue }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input type={type} name={name} id={id} defaultValue={defaultValue} />
    </>
  );
}

export default FormInput;
