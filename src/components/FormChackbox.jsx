function FormCheckbox({ id, label, name, defaultChecked = false }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        type="checkbox"
        name={name}
        id={id}
        defaultChecked={defaultChecked}
      />
    </>
  );
}

export default FormCheckbox;
