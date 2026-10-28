function ErrorElement() {
  const error = useRouteError();
  console.error(error);

  return <div>There was an error...</div>;
}

export default ErrorElement;
