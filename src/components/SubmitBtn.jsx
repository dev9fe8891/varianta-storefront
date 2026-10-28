import { useNavigation } from "react-router-dom";

function SubmitBtn({ label = "Submit" }) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <button type="submit" disabled={isSubmitting}>
      {isSubmitting ? "Sending..." : label}
    </button>
  );
}

export default SubmitBtn;
