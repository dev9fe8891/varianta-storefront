import { useRouteError, Link } from "react-router-dom";

function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  if (error.status === 404) {
    return (
      <>
        <div>404</div>
        <div>page not found</div>
        <div>Sorry, we couldn't find the page you're looking for.</div>
        <Link to="/">GO BACK HOME</Link>
      </>
    );
  }

  return <div>There was an error...</div>;
}

export default ErrorPage;
